-- ============================================================================
-- LocalEats Seed Data (Demo Users, Places, Owner-Only Notes, and Active Shares)
-- Password for all seeded accounts: password123
-- ============================================================================

-- Pre-computed bcrypt hash for 'password123' ($2a$10$...)
-- Generated via bcryptjs.hashSync('password123', 10)
INSERT INTO users (id, full_name, email, password_hash, avatar_url, badge_color) VALUES
  (
    '11111111-1111-1111-1111-111111111101',
    'Ayesha Khan',
    'ayesha@example.com',
    '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    '#E02424'
  ),
  (
    '11111111-1111-1111-1111-111111111102',
    'Ahsan Ali',
    'ahsan@example.com',
    '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    '#2563EB'
  ),
  (
    '11111111-1111-1111-1111-111111111103',
    'Bilal Khan',
    'bilal@example.com',
    '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    '#EA580C'
  ),
  (
    '11111111-1111-1111-1111-111111111104',
    'Sara Ahmed',
    'sara@example.com',
    '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    '#16A34A'
  ),
  (
    '11111111-1111-1111-1111-111111111105',
    'Omar Farooq',
    'omar@example.com',
    '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy',
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
    '#7C3AED'
  )
ON CONFLICT (email) DO NOTHING;

-- Insert Places (Temporarily set session user so RLS WITH CHECK passes during seed)
SET LOCAL app.current_user_id = '11111111-1111-1111-1111-111111111101';

INSERT INTO places (
  id, owner_id, name, cuisine, city, address, rating, reviews_count,
  is_favorite, plan_to_visit, latitude, longitude, map_x, map_y, image_url, photos
) VALUES
  (
    '22222222-2222-2222-2222-222222222201',
    '11111111-1111-1111-1111-111111111101',
    'Bundu Khan Restaurant',
    'Pakistani • BBQ',
    'Dubai',
    'Al Garhoud, Near Sheikh Rashid Road, Dubai',
    4.6, 1240, TRUE, FALSE, 25.2425, 55.3442, 43, 54,
    'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80',
    '["https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80","https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80","https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80"]'::jsonb
  ),
  (
    '22222222-2222-2222-2222-222222222202',
    '11111111-1111-1111-1111-111111111101',
    'Pizza Hut',
    'Italian • Pizza',
    'Dubai',
    'Jumeirah Beach Road, Umm Suqeim 1, Dubai',
    4.4, 890, FALSE, TRUE, 25.1582, 55.2094, 29, 69,
    'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80',
    '["https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80","https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80"]'::jsonb
  ),
  (
    '22222222-2222-2222-2222-222222222203',
    '11111111-1111-1111-1111-111111111101',
    'Al Reef Biryani',
    'Biryani • Pakistani',
    'Sharjah',
    'Al Majaz Waterfront, Corniche Street, Sharjah',
    4.5, 640, TRUE, FALSE, 25.3284, 55.3852, 67, 26,
    'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=80',
    '["https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=900&q=80"]'::jsonb
  ),
  (
    '22222222-2222-2222-2222-222222222204',
    '11111111-1111-1111-1111-111111111101',
    'Nando''s',
    'Peri-Peri • Grilled Chicken',
    'Dubai',
    'Downtown Dubai, Sheikh Mohammed bin Rashid Blvd, Dubai',
    4.3, 1120, FALSE, TRUE, 25.1972, 55.2744, 43, 36,
    'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=900&q=80',
    '["https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?auto=format&fit=crop&w=900&q=80"]'::jsonb
  ),
  (
    '22222222-2222-2222-2222-222222222205',
    '11111111-1111-1111-1111-111111111101',
    'Ravi Restaurant',
    'Pakistani • Traditional',
    'Dubai',
    'Al Satwa Road, Al Satwa, Dubai',
    4.7, 3450, TRUE, FALSE, 25.2255, 55.2721, 54, 42,
    'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=80',
    '["https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=80"]'::jsonb
  ),
  (
    '22222222-2222-2222-2222-222222222206',
    '11111111-1111-1111-1111-111111111101',
    'Arabian Tea House',
    'Emirati • Cafe',
    'Dubai',
    'Al Fahidi Historical Neighbourhood, Bur Dubai, Dubai',
    4.8, 2180, TRUE, TRUE, 25.2635, 55.2972, 54, 64,
    'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80',
    '["https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80"]'::jsonb
  )
ON CONFLICT (id) DO NOTHING;

INSERT INTO place_notes (place_id, owner_id, note_text) VALUES
  ('22222222-2222-2222-2222-222222222201', '11111111-1111-1111-1111-111111111101', 'Try the chicken karahi and seekh kebab. Great place for family dinner.'),
  ('22222222-2222-2222-2222-222222222202', '11111111-1111-1111-1111-111111111101', 'Super Supreme stuffed crust is best when ordered hot dine-in.'),
  ('22222222-2222-2222-2222-222222222203', '11111111-1111-1111-1111-111111111101', 'Ask for extra raita and mint chutney. Friday special mutton dum biryani.'),
  ('22222222-2222-2222-2222-222222222204', '11111111-1111-1111-1111-111111111101', 'Garlic + Hot peri-peri half chicken with spicy rice and garlic bread.'),
  ('22222222-2222-2222-2222-222222222205', '11111111-1111-1111-1111-111111111101', 'Late night mutton peshawari and butter naan.'),
  ('22222222-2222-2222-2222-222222222206', '11111111-1111-1111-1111-111111111101', 'Karak chai and regag bread in the courtyard.')
ON CONFLICT (place_id) DO NOTHING;

INSERT INTO place_shares (place_id, owner_id, recipient_id, permission) VALUES
  ('22222222-2222-2222-2222-222222222201', '11111111-1111-1111-1111-111111111101', '11111111-1111-1111-1111-111111111102', 'Can View'),
  ('22222222-2222-2222-2222-222222222201', '11111111-1111-1111-1111-111111111101', '11111111-1111-1111-1111-111111111103', 'Can View')
ON CONFLICT DO NOTHING;

-- Seed places owned by Ahsan & Bilal and shared WITH Ayesha (for Shared With Me view)
SET LOCAL app.current_user_id = '11111111-1111-1111-1111-111111111102';

INSERT INTO places (
  id, owner_id, name, cuisine, city, address, rating, reviews_count,
  latitude, longitude, map_x, map_y, image_url, photos
) VALUES (
  '22222222-2222-2222-2222-222222222207',
  '11111111-1111-1111-1111-111111111102',
  'Spice Garden Grill',
  'Pakistani • Mughlai',
  'Dubai',
  'Oud Metha Road, Near Lamcy Plaza, Dubai',
  4.7, 980, 25.2361, 55.3115, 48, 48,
  'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80',
  '["https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80"]'::jsonb
) ON CONFLICT (id) DO NOTHING;

INSERT INTO place_notes (place_id, owner_id, note_text) VALUES (
  '22222222-2222-2222-2222-222222222207',
  '11111111-1111-1111-1111-111111111102',
  'Ahsan secret note: Ask for table #4 on the terrace (Ayesha cannot see this due to RLS).'
) ON CONFLICT (place_id) DO NOTHING;

INSERT INTO place_shares (place_id, owner_id, recipient_id, permission) VALUES (
  '22222222-2222-2222-2222-222222222207',
  '11111111-1111-1111-1111-111111111102',
  '11111111-1111-1111-1111-111111111101',
  'Can View'
) ON CONFLICT DO NOTHING;

SET LOCAL app.current_user_id = '11111111-1111-1111-1111-111111111103';

INSERT INTO places (
  id, owner_id, name, cuisine, city, address, rating, reviews_count,
  latitude, longitude, map_x, map_y, image_url, photos
) VALUES (
  '22222222-2222-2222-2222-222222222208',
  '11111111-1111-1111-1111-111111111103',
  'Cafe Corner Roastery',
  'Specialty Coffee • Bakery',
  'Dubai',
  'City Walk, Building 6, Al Wasl, Dubai',
  4.6, 530, 25.2075, 55.2625, 38, 50,
  'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80',
  '["https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80"]'::jsonb
) ON CONFLICT (id) DO NOTHING;

INSERT INTO place_notes (place_id, owner_id, note_text) VALUES (
  '22222222-2222-2222-2222-222222222208',
  '11111111-1111-1111-1111-111111111103',
  'Bilal secret note: Try the pistachio croissant (hidden by RLS from recipients).'
) ON CONFLICT (place_id) DO NOTHING;

INSERT INTO place_shares (place_id, owner_id, recipient_id, permission) VALUES (
  '22222222-2222-2222-2222-222222222208',
  '11111111-1111-1111-1111-111111111103',
  '11111111-1111-1111-1111-111111111101',
  'Can View'
) ON CONFLICT DO NOTHING;
