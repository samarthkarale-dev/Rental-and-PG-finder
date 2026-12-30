# Changelog

All notable changes are recorded phase by phase.

## Phase 1 — Documentation & Database Design (2026-12-30)

- Cloned empty repository on branch `main`.
- Added `.gitignore` (excludes `node_modules/`, `.env`, build output, and uploaded images while preserving `server/uploads/.gitkeep`).
- Added `server/uploads/.gitkeep`.
- Created `README.md` and full project documentation under `docs/`:
  - `REQUIREMENTS.md`, `ARCHITECTURE.md`, `DATABASE.md`, `API.md`, `UI_GUIDELINES.md`, `TASKS.md`, `TESTING.md`, `VIVA_NOTES.md`, `CHANGELOG.md`.
- Created `database/schema.sql` with 9 normalized MySQL tables, foreign keys, constraints, and indexes.
- Created `database/seed.sql` with realistic Indian sample data (amenities, 5 demo users, 10 listings across Pune, Bengaluru, Hyderabad, and Mumbai, saved listings, enquiries, reviews, and a sample report).
