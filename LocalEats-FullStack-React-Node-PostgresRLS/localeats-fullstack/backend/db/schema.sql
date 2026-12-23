-- ============================================================================
-- LocalEats PostgreSQL Schema & Row-Level Security (RLS) Policies
-- Based on LocalEats SOAML System Design & Detailed SRS
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Create a dedicated non-superuser role for the Node.js API.
-- Note: PostgreSQL superusers bypass RLS by default unless FORCE ROW LEVEL SECURITY
-- is enabled; using a dedicated application role is standard security practice.
DO $$
BEGIN
  IF NOT EXISTS (SELECT FROM pg_catalog.pg_roles WHERE rolname = 'localeats_app') THEN
    CREATE ROLE localeats_app LOGIN PASSWORD 'localeats_pass';
  END IF;
END
$$;

-- Helper function to read the authenticated user UUID set per transaction by Node.js
CREATE OR REPLACE FUNCTION current_app_user_id() RETURNS UUID AS $$
BEGIN
  RETURN NULLIF(current_setting('app.current_user_id', true), '')::UUID;
EXCEPTION
  WHEN others THEN
    RETURN NULL;
END;
$$ LANGUAGE plpgsql STABLE;

-- ============================================================================
-- TABLES
-- ============================================================================

DROP TABLE IF EXISTS place_shares CASCADE;
DROP TABLE IF EXISTS place_notes CASCADE;
DROP TABLE IF EXISTS places CASCADE;
DROP TABLE IF EXISTS users CASCADE;

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  avatar_url TEXT,
  badge_color VARCHAR(20) DEFAULT '#2563EB',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE places (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(180) NOT NULL,
  cuisine VARCHAR(120) NOT NULL DEFAULT 'Pakistani • BBQ',
  city VARCHAR(100) NOT NULL DEFAULT 'Dubai',
  address TEXT NOT NULL,
  rating NUMERIC(2,1) NOT NULL DEFAULT 4.5,
  reviews_count INTEGER NOT NULL DEFAULT 1,
  is_favorite BOOLEAN NOT NULL DEFAULT FALSE,
  plan_to_visit BOOLEAN NOT NULL DEFAULT FALSE,
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  map_x INTEGER DEFAULT 50,
  map_y INTEGER DEFAULT 50,
  image_url TEXT,
  photos JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_places_owner_id ON places(owner_id);

-- Separate table for private notes to guarantee strict owner-only RLS isolation (SRS SEC-003)
CREATE TABLE place_notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  place_id UUID NOT NULL UNIQUE REFERENCES places(id) ON DELETE CASCADE,
  owner_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  note_text TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_place_notes_place_owner ON place_notes(place_id, owner_id);

-- Explicit place sharing with registered recipients & revocation support (SRS FR-015 to FR-018)
CREATE TABLE place_shares (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  place_id UUID NOT NULL REFERENCES places(id) ON DELETE CASCADE,
  owner_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  recipient_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  permission VARCHAR(32) NOT NULL DEFAULT 'Can View',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  revoked_at TIMESTAMPTZ NULL,
  CONSTRAINT chk_no_self_share CHECK (owner_id <> recipient_id)
);

-- Enforce uniqueness for active (non-revoked) shares between owner, place, and recipient
CREATE UNIQUE INDEX idx_unique_active_share
  ON place_shares(place_id, recipient_id)
  WHERE revoked_at IS NULL;

CREATE INDEX idx_place_shares_recipient ON place_shares(recipient_id) WHERE revoked_at IS NULL;

-- ============================================================================
-- GRANTS TO APPLICATION ROLE
-- ============================================================================
GRANT USAGE ON SCHEMA public TO localeats_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON users, places, place_notes, place_shares TO localeats_app;

-- ============================================================================
-- ROW-LEVEL SECURITY (RLS) POLICIES
-- ============================================================================

ALTER TABLE places ENABLE ROW LEVEL SECURITY;
ALTER TABLE places FORCE ROW LEVEL SECURITY;

ALTER TABLE place_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE place_notes FORCE ROW LEVEL SECURITY;

ALTER TABLE place_shares ENABLE ROW LEVEL SECURITY;
ALTER TABLE place_shares FORCE ROW LEVEL SECURITY;

-- 1. PLACES POLICIES
-- Owner can read own places; Recipient can read ONLY if an active (unrevoked) share exists
CREATE POLICY places_select_owner_or_active_recipient ON places
  FOR SELECT
  USING (
    owner_id = current_app_user_id()
    OR EXISTS (
      SELECT 1
      FROM place_shares ps
      WHERE ps.place_id = places.id
        AND ps.recipient_id = current_app_user_id()
        AND ps.revoked_at IS NULL
    )
  );

-- Only the authenticated owner can insert their own places
CREATE POLICY places_insert_owner_only ON places
  FOR INSERT
  WITH CHECK (owner_id = current_app_user_id());

-- Only the owner can update their own places
CREATE POLICY places_update_owner_only ON places
  FOR UPDATE
  USING (owner_id = current_app_user_id())
  WITH CHECK (owner_id = current_app_user_id());

-- Only the owner can delete their own places
CREATE POLICY places_delete_owner_only ON places
  FOR DELETE
  USING (owner_id = current_app_user_id());

-- 2. PLACE_NOTES POLICIES (Strictly Owner-Only — Recipients NEVER see notes)
CREATE POLICY place_notes_owner_all ON place_notes
  FOR ALL
  USING (owner_id = current_app_user_id())
  WITH CHECK (owner_id = current_app_user_id());

-- 3. PLACE_SHARES POLICIES
-- Owner can view all shares they created; Recipient can view active shares addressed to them
CREATE POLICY place_shares_select_policy ON place_shares
  FOR SELECT
  USING (
    owner_id = current_app_user_id()
    OR (recipient_id = current_app_user_id() AND revoked_at IS NULL)
  );

-- Only the place owner can create a share
CREATE POLICY place_shares_insert_owner_only ON place_shares
  FOR INSERT
  WITH CHECK (
    owner_id = current_app_user_id()
    AND EXISTS (
      SELECT 1 FROM places p
      WHERE p.id = place_shares.place_id
        AND p.owner_id = current_app_user_id()
    )
  );

-- Only the place owner can revoke/update a share
CREATE POLICY place_shares_update_owner_only ON place_shares
  FOR UPDATE
  USING (owner_id = current_app_user_id())
  WITH CHECK (owner_id = current_app_user_id());

-- Only the place owner can delete a share
CREATE POLICY place_shares_delete_owner_only ON place_shares
  FOR DELETE
  USING (owner_id = current_app_user_id());
