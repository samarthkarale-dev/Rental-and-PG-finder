# Changelog

All notable changes are recorded phase by phase.

## Phase 2 — Backend Setup & Authentication (2026-12-30)

- Added `server/package.json` (`express`, `mysql2`, `bcrypt`, `jsonwebtoken`, `cors`, `dotenv`, dev-only `nodemon`) and `server/.env.example`.
- Added config modules: `server/src/config/env.js`, `server/src/config/db.js`.
- Added utilities: `appError.js`, `jwt.js`, `hashPassword.js`.
- Added middleware: `errorHandler.js` (404 + central error handler), `auth.js` (`requireAuth` and `optionalAuth`), `role.js` (`requireRole`).
- Added authentication module: `authValidator.js`, `userModel.js`, `authController.js`, `authRoutes.js` (`POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`).
- Added `server/src/app.js` and `server/src/server.js` with `/api/health` and static `/uploads` serving.
- Note: `npm install` and live API testing are pending Node.js and MySQL installation.

## Phase 1 — Documentation & Database Design (2026-12-30)

- Cloned empty repository on branch `main`.
- Added `.gitignore` (excludes `node_modules/`, `.env`, build output, and uploaded images while preserving `server/uploads/.gitkeep`).
- Added `server/uploads/.gitkeep`.
- Created `README.md` and full project documentation under `docs/`:
  - `REQUIREMENTS.md`, `ARCHITECTURE.md`, `DATABASE.md`, `API.md`, `UI_GUIDELINES.md`, `TASKS.md`, `TESTING.md`, `VIVA_NOTES.md`, `CHANGELOG.md`.
- Created `database/schema.sql` with 9 normalized MySQL tables, foreign keys, constraints, and indexes.
- Created `database/seed.sql` with realistic Indian sample data (amenities, 5 demo users, 10 listings across Pune, Bengaluru, Hyderabad, and Mumbai, saved listings, enquiries, reviews, and a sample report).
