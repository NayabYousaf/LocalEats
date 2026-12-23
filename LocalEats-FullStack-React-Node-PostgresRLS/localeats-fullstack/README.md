# LocalEats — Full-Stack Application (React + Node.js/Express + PostgreSQL with Row-Level Security)

A complete, ready-to-run full-stack implementation of **LocalEats**, built directly from the 9 Figma screens and the **LocalEats SOAML System Design & Architecture** specification.

## Architecture Overview
1. **Frontend (`frontend/`)**: React 18 + Vite + React Router DOM implementing all 9 Figma screens plus *Shared With Me* and *Settings*, connected via REST API (`src/services/api.js`) with graceful fallback support.
2. **Backend (`backend/`)**: Node.js + Express REST API enforcing SOAML service contracts (`Account Service`, `Place Collection Service`, `Private Note Service`, `Place Sharing Service`), JWT authentication, input validation, and PostgreSQL transaction-scoped Row-Level Security (`SET LOCAL app.current_user_id`).
3. **Database (`backend/db/`)**:
   - `schema.sql`: PostgreSQL tables (`users`, `places`, `place_notes`, `place_shares`), indexes, constraints, non-superuser `localeats_app` role (so RLS is strictly enforced), and **Row-Level Security (RLS) policies**.
   - `seed.sql`: Pre-seeded demo accounts (`ayesha@example.com`, `ahsan@example.com`, `bilal@example.com`, `sara@example.com`, `omar@example.com`) and sample Dubai/Sharjah restaurants matching the Figma designs.

## Security & RLS Guarantees (Enforced at Database Level)
- **Owner-Only Places**: Users can only `INSERT`, `UPDATE`, and `DELETE` rows in `places` where `owner_id = app.current_user_id()`.
- **Active-Share Reads**: Recipients can `SELECT` a shared place **only** while an active row exists in `place_shares` (`revoked_at IS NULL`). Revoking a share immediately blocks subsequent database reads.
- **Strictly Owner-Only Private Notes**: `place_notes` has an RLS policy restricted exclusively to `owner_id = app.current_user_id()`. Recipients never receive private notes even when a place is shared with them.

---

## Quick Start (Option A: Local Node.js + PostgreSQL)

### 1. Set Up PostgreSQL Database
Create the database and run the schema + seed scripts:
```bash
psql -U postgres -c "CREATE DATABASE localeats;"
psql -U postgres -d localeats -f backend/db/schema.sql
psql -U postgres -d localeats -f backend/db/seed.sql
```

### 2. Start the Node.js Backend
```bash
cd backend
cp .env.example .env
# Edit .env if your local Postgres password differs from 'localeats_pass'
npm install
npm run dev
```
The API server runs at `http://localhost:5000`.

### 3. Start the React Frontend
Open a second terminal:
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```
Open `http://localhost:3000` in your browser.

### Demo Login Credentials
- **Email**: `ayesha@example.com`
- **Password**: `password123`
*(Or register a brand-new account on the Sign Up screen — it creates a real user in PostgreSQL!)*

---

## Quick Start (Option B: Docker Compose)
```bash
docker compose up --build
```
- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:5000`
- PostgreSQL: `localhost:5432`
