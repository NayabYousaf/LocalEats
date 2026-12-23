const express = require('express');
const { withRlsContext } = require('../config/db');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

function extractCityFromAddress(address) {
  if (!address) return 'Dubai';
  const lower = address.toLowerCase();
  if (lower.includes('sharjah')) return 'Sharjah';
  if (lower.includes('abu dhabi')) return 'Abu Dhabi';
  if (lower.includes('ajman')) return 'Ajman';
  const parts = address
    .split(',')
    .map((p) => p.trim())
    .filter(Boolean);
  return parts.length > 1 ? parts[parts.length - 1] : parts[0] || 'Dubai';
}

function mapPlaceRow(row, currentUserId) {
  const isOwner = row.owner_id === currentUserId;
  return {
    id: row.id,
    ownerId: row.owner_id,
    isOwner,
    name: row.name,
    cuisine: row.cuisine,
    city: row.city,
    address: row.address,
    rating: Number(row.rating),
    reviewsCount: Number(row.reviews_count),
    isFavorite: Boolean(row.is_favorite),
    planToVisit: Boolean(row.plan_to_visit),
    coordinates: {
      lat: row.latitude != null ? Number(row.latitude) : 25.2425,
      lng: row.longitude != null ? Number(row.longitude) : 55.3442,
      mapX: row.map_x != null ? Number(row.map_x) : 45,
      mapY: row.map_y != null ? Number(row.map_y) : 50
    },
    image:
      row.image_url ||
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80',
    previewThumb:
      row.image_url ||
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=400&q=80',
    photos: Array.isArray(row.photos) ? row.photos : [],
    // Private notes are returned ONLY when PostgreSQL RLS permits the owner row
    privateNote: isOwner ? row.note_text || '' : null,
    sharedBy:
      !isOwner && row.owner_name
        ? {
            id: row.owner_id,
            name: row.owner_name,
            email: row.owner_email,
            avatar: row.owner_avatar
          }
        : null,
    createdAt: row.created_at
  };
}

// GET /api/places — List owner's places (enforced via PostgreSQL RLS)
router.get('/', requireAuth, async (req, res) => {
  try {
    const places = await withRlsContext(req.user.id, async (client) => {
      const result = await client.query(
        `SELECT p.*, pn.note_text
         FROM places p
         LEFT JOIN place_notes pn ON pn.place_id = p.id
         WHERE p.owner_id = current_app_user_id()
         ORDER BY p.created_at DESC`
      );
      return result.rows.map((r) => mapPlaceRow(r, req.user.id));
    });

    return res.json({ places });
  } catch (err) {
    console.error('GET /api/places error:', err.message);
    return res.status(500).json({ error: 'Failed to load your saved places.' });
  }
});

// GET /api/places/shared-with-me — List places shared with current user via active shares (RLS)
router.get('/shared-with-me', requireAuth, async (req, res) => {
  try {
    const sharedPlaces = await withRlsContext(req.user.id, async (client) => {
      // Notice: place_notes is NOT joined here AND PostgreSQL RLS blocks recipient reads on place_notes
      const result = await client.query(
        `SELECT p.*,
                u.full_name AS owner_name,
                u.email AS owner_email,
                u.avatar_url AS owner_avatar,
                ps.created_at AS shared_at
         FROM places p
         JOIN place_shares ps ON ps.place_id = p.id
         JOIN users u ON u.id = p.owner_id
         WHERE p.owner_id <> current_app_user_id()
           AND ps.recipient_id = current_app_user_id()
           AND ps.revoked_at IS NULL
         ORDER BY ps.created_at DESC`
      );
      return result.rows.map((r) => mapPlaceRow(r, req.user.id));
    });

    return res.json({ places: sharedPlaces });
  } catch (err) {
    console.error('GET /api/places/shared-with-me error:', err.message);
    return res.status(500).json({ error: 'Failed to load shared places.' });
  }
});

// GET /api/places/:id — View single place (owner or active recipient via RLS)
router.get('/:id', requireAuth, async (req, res) => {
  try {
    const place = await withRlsContext(req.user.id, async (client) => {
      const result = await client.query(
        `SELECT p.*,
                pn.note_text,
                u.full_name AS owner_name,
                u.email AS owner_email,
                u.avatar_url AS owner_avatar
         FROM places p
         LEFT JOIN place_notes pn ON pn.place_id = p.id
         LEFT JOIN users u ON u.id = p.owner_id
         WHERE p.id = $1`,
        [req.params.id]
      );
      if (result.rows.length === 0) return null;
      return mapPlaceRow(result.rows[0], req.user.id);
    });

    if (!place) {
      return res
        .status(404)
        .json({ error: 'Place not found or access has been revoked.' });
    }

    return res.json({ place });
  } catch (err) {
    console.error('GET /api/places/:id error:', err.message);
    return res.status(500).json({ error: 'Failed to load place details.' });
  }
});

// POST /api/places — Create a new private place + optional owner-only private note
router.post('/', requireAuth, async (req, res) => {
  try {
    const { name, location, cuisine, privateNote, image, planToVisit } = req.body || {};

    if (!name || !name.trim()) {
      return res.status(400).json({ error: 'Restaurant Name is required.' });
    }
    if (!location || !location.trim()) {
      return res.status(400).json({ error: 'Location is required.' });
    }

    const city = extractCityFromAddress(location);
    const defaultImg =
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80';
    const finalImg = image || defaultImg;
    const mapX = Math.floor(32 + Math.random() * 38);
    const mapY = Math.floor(28 + Math.random() * 42);
    const lat = +(25.21 + Math.random() * 0.05).toFixed(4);
    const lng = +(55.26 + Math.random() * 0.05).toFixed(4);

    const createdPlace = await withRlsContext(req.user.id, async (client) => {
      const placeInsert = await client.query(
        `INSERT INTO places (
          owner_id, name, cuisine, city, address, plan_to_visit,
          latitude, longitude, map_x, map_y, image_url, photos
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12::jsonb)
        RETURNING *`,
        [
          req.user.id,
          name.trim(),
          (cuisine || 'Pakistani • BBQ').trim(),
          city,
          location.trim(),
          Boolean(planToVisit),
          lat,
          lng,
          mapX,
          mapY,
          finalImg,
          JSON.stringify([finalImg])
        ]
      );

      const row = placeInsert.rows[0];
      const noteClean = privateNote ? privateNote.trim() : '';

      await client.query(
        `INSERT INTO place_notes (place_id, owner_id, note_text)
         VALUES ($1, $2, $3)`,
        [row.id, req.user.id, noteClean]
      );

      return mapPlaceRow({ ...row, note_text: noteClean }, req.user.id);
    });

    return res.status(201).json({ place: createdPlace });
  } catch (err) {
    console.error('POST /api/places error:', err.message);
    return res.status(500).json({ error: 'Failed to save place.' });
  }
});

// PATCH /api/places/:id — Update place details or favorite status (Owner-only via RLS)
router.patch('/:id', requireAuth, async (req, res) => {
  try {
    const { name, cuisine, address, isFavorite, planToVisit } = req.body || {};

    const updated = await withRlsContext(req.user.id, async (client) => {
      const existing = await client.query('SELECT * FROM places WHERE id = $1', [
        req.params.id
      ]);
      if (existing.rows.length === 0) {
        return { notFound: true };
      }
      const cur = existing.rows[0];
      if (cur.owner_id !== req.user.id) {
        return { forbidden: true };
      }

      const nextName = name !== undefined ? name.trim() : cur.name;
      const nextCuisine = cuisine !== undefined ? cuisine.trim() : cur.cuisine;
      const nextAddress = address !== undefined ? address.trim() : cur.address;
      const nextCity =
        address !== undefined ? extractCityFromAddress(nextAddress) : cur.city;
      const nextFav =
        isFavorite !== undefined ? Boolean(isFavorite) : cur.is_favorite;
      const nextPlan =
        planToVisit !== undefined ? Boolean(planToVisit) : cur.plan_to_visit;

      const result = await client.query(
        `UPDATE places
         SET name = $1,
             cuisine = $2,
             address = $3,
             city = $4,
             is_favorite = $5,
             plan_to_visit = $6,
             updated_at = NOW()
         WHERE id = $7
         RETURNING *`,
        [nextName, nextCuisine, nextAddress, nextCity, nextFav, nextPlan, req.params.id]
      );

      if (result.rows.length === 0) return { forbidden: true };

      const noteRes = await client.query(
        'SELECT note_text FROM place_notes WHERE place_id = $1',
        [req.params.id]
      );

      return {
        place: mapPlaceRow(
          { ...result.rows[0], note_text: noteRes.rows[0]?.note_text || '' },
          req.user.id
        )
      };
    });

    if (updated.notFound) {
      return res.status(404).json({ error: 'Place not found.' });
    }
    if (updated.forbidden) {
      return res.status(403).json({
        error: 'Access Denied (RLS): Only the place owner can edit this place.'
      });
    }

    return res.json({ place: updated.place });
  } catch (err) {
    console.error('PATCH /api/places/:id error:', err.message);
    return res.status(500).json({ error: 'Failed to update place.' });
  }
});

// PUT /api/places/:id/note — Private Note Service (Strictly Owner-Only via RLS)
router.put('/:id/note', requireAuth, async (req, res) => {
  try {
    const noteText = req.body?.noteText !== undefined ? String(req.body.noteText) : '';

    const result = await withRlsContext(req.user.id, async (client) => {
      const placeRes = await client.query(
        'SELECT id, owner_id FROM places WHERE id = $1',
        [req.params.id]
      );
      if (placeRes.rows.length === 0) return { notFound: true };
      if (placeRes.rows[0].owner_id !== req.user.id) return { forbidden: true };

      await client.query(
        `INSERT INTO place_notes (place_id, owner_id, note_text, updated_at)
         VALUES ($1, $2, $3, NOW())
         ON CONFLICT (place_id)
         DO UPDATE SET note_text = EXCLUDED.note_text, updated_at = NOW()`,
        [req.params.id, req.user.id, noteText]
      );

      return { noteText };
    });

    if (result.notFound) {
      return res.status(404).json({ error: 'Place not found.' });
    }
    if (result.forbidden) {
      return res.status(403).json({
        error: 'Access Denied (RLS): Private notes are strictly owner-only.'
      });
    }

    return res.json({ privateNote: result.noteText });
  } catch (err) {
    console.error('PUT /api/places/:id/note error:', err.message);
    return res.status(500).json({ error: 'Failed to save private note.' });
  }
});

// DELETE /api/places/:id — Delete place (Owner-only via RLS)
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const outcome = await withRlsContext(req.user.id, async (client) => {
      const del = await client.query(
        'DELETE FROM places WHERE id = $1 RETURNING id',
        [req.params.id]
      );
      return del.rowCount > 0;
    });

    if (!outcome) {
      return res.status(403).json({
        error: 'Place not found or access denied by Row-Level Security policy.'
      });
    }

    return res.json({ success: true });
  } catch (err) {
    console.error('DELETE /api/places/:id error:', err.message);
    return res.status(500).json({ error: 'Failed to delete place.' });
  }
});

// GET /api/places/:id/shares — List active shares for an owned place
router.get('/:id/shares', requireAuth, async (req, res) => {
  try {
    const shares = await withRlsContext(req.user.id, async (client) => {
      const resShares = await client.query(
        `SELECT ps.id, ps.place_id, ps.recipient_id, ps.permission, ps.created_at,
                u.full_name, u.email, u.avatar_url, u.badge_color
         FROM place_shares ps
         JOIN users u ON u.id = ps.recipient_id
         WHERE ps.place_id = $1
           AND ps.owner_id = current_app_user_id()
           AND ps.revoked_at IS NULL
         ORDER BY ps.created_at ASC`,
        [req.params.id]
      );

      return resShares.rows.map((r) => ({
        id: r.id,
        placeId: r.place_id,
        permission: r.permission,
        createdAt: r.created_at,
        recipient: {
          id: r.recipient_id,
          name: r.full_name,
          email: r.email,
          avatar:
            r.avatar_url ||
            'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
          badgeColor: r.badge_color || '#2563EB'
        }
      }));
    });

    return res.json({ shares });
  } catch (err) {
    console.error('GET /api/places/:id/shares error:', err.message);
    return res.status(500).json({ error: 'Failed to fetch active shares.' });
  }
});

// PUT /api/places/:id/shares — Sync active shares & revoke removed recipients (SRS FR-015..018)
router.put('/:id/shares', requireAuth, async (req, res) => {
  try {
    const recipients = Array.isArray(req.body?.recipients) ? req.body.recipients : [];

    const outcome = await withRlsContext(req.user.id, async (client) => {
      const placeCheck = await client.query(
        'SELECT id, owner_id FROM places WHERE id = $1',
        [req.params.id]
      );
      if (placeCheck.rows.length === 0) return { notFound: true };
      if (placeCheck.rows[0].owner_id !== req.user.id) return { forbidden: true };

      const targetIds = recipients
        .map((r) => r.recipientId)
        .filter((rid) => rid && rid !== req.user.id);

      // Revoke any previously active shares not in targetIds
      if (targetIds.length === 0) {
        await client.query(
          `UPDATE place_shares
           SET revoked_at = NOW()
           WHERE place_id = $1
             AND owner_id = current_app_user_id()
             AND revoked_at IS NULL`,
          [req.params.id]
        );
      } else {
        await client.query(
          `UPDATE place_shares
           SET revoked_at = NOW()
           WHERE place_id = $1
             AND owner_id = current_app_user_id()
             AND revoked_at IS NULL
             AND NOT (recipient_id = ANY($2::uuid[]))`,
          [req.params.id, targetIds]
        );
      }

      // Insert active shares for newly added recipients
      for (const item of recipients) {
        if (!item.recipientId || item.recipientId === req.user.id) continue;
        await client.query(
          `INSERT INTO place_shares (place_id, owner_id, recipient_id, permission)
           VALUES ($1, $2, $3, $4)
           ON CONFLICT (place_id, recipient_id) WHERE revoked_at IS NULL
           DO UPDATE SET permission = EXCLUDED.permission`,
          [req.params.id, req.user.id, item.recipientId, item.permission || 'Can View']
        );
      }

      return { success: true };
    });

    if (outcome.notFound) {
      return res.status(404).json({ error: 'Place not found.' });
    }
    if (outcome.forbidden) {
      return res.status(403).json({
        error: 'Access Denied (RLS): Only the owner can share or revoke access.'
      });
    }

    return res.json({ success: true });
  } catch (err) {
    console.error('PUT /api/places/:id/shares error:', err.message);
    return res.status(500).json({ error: 'Failed to update share settings.' });
  }
});

module.exports = router;
