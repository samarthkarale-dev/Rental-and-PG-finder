# Changelog

All notable changes are recorded phase by phase.

## Environment & Build Verification (2026-12-30)

- Installed Node.js LTS (`v26.15.1`), `npm` (`11.21.3`), and MySQL Server `8.4.9`.
- Installed `server/` (199 packages) and `client/` (70 packages) dependencies and added `package-lock.json` files.
- Verified backend app loads (`SERVER_LOAD_OK`), `bcrypt` works (`BCRYPT_OK`), and frontend builds cleanly (`vite build`, 1631 modules, 3.72s).
- Updated `docs/TESTING.md` with actual build/load results. Live DB/API tests remain pending initial MySQL configurator setup.

## Phase 7 — Testing, UI Polish & Final Documentation (2026-12-30)

- Added `NotFoundPage` catch-all route (`*`) so invalid URLs render a helpful message.
- Updated `README.md` with final setup, Vite proxy note, and `hash-password` instructions for `database/seed.sql`.
- Updated `docs/TASKS.md` and `docs/TESTING.md` clearly marking runtime checks as pending local Node.js/MySQL installation.

## Phase 6 — Admin Panel (2026-12-30)

- Backend: added `adminModel.js`, `adminController.js`, and `adminRoutes.js` mounted at `/api/admin` (admin-only stats, listing approval/rejection, user enable/disable with self-protection, report review/dismissal).
- Frontend: added `adminService.js` and `AdminDashboardPage` (`/admin`), updated `Navbar`, `App` routes, and `LoginPage` redirect.
- Note: runtime testing pending Node.js and MySQL installation.

## Phase 5 — Saved Listings, Enquiries, Reviews & Reports (2026-12-30)

- Backend: added `/api/saved`, `/api/enquiries`, `/api/reviews`, `/api/listings/:id/reviews`, and `/api/reports` with full role and ownership checks.
- Frontend: added `SavedListingsPage`, `EnquiriesPage` (shared for tenant sent & owner received with inline reply), `ReviewsSection`, and `TenantActionsCard` (save, enquire, report) on `ListingDetailsPage`.
- Updated `Navbar` and `App` routes for `/saved` and `/enquiries`.
- Note: runtime testing pending Node.js and MySQL installation.

## Phase 4 — Search & Filters (2026-12-30)

- Backend: added `searchApprovedListings` (all 9 filters, sorting, pagination) and `getPublicListingById` with `optionalAuth` so owner phone numbers are returned only to logged-in users.
- Frontend: added `SearchBar`, `FilterSidebar` (collapsible on mobile), `ListingCard`, `ImageGallery`, full search-first `HomePage`, and `ListingDetailsPage` (`/listings/:id`).
- Note: runtime testing pending Node.js and MySQL installation.

## Phase 3 — Listings & Image Upload (2026-12-30)

- Backend: added `multer` to `server/package.json`, `upload.js` middleware (JPG/PNG/WebP, max 5 MB, max 5 photos per listing), `MulterError` handling in `errorHandler.js`.
- Backend: added `listingValidator.js`, `listingModel.js`, `listingController.js`, and `listingRoutes.js` mounted at `/api/listings` (amenities, owner CRUD, ownership checks, image upload/delete).
- Frontend: initialized `client/` with Vite, React 18, React Router 6, CSS Modules, design tokens (`variables.css`, `global.css`), `lucide-react`, and dev proxy to `http://localhost:5000`.
- Frontend: added `AuthContext`, API service layer, `Navbar`, `Footer`, `MainLayout`, `ProtectedRoute`, `StateMessage`, `StatusBadge`, `LoginPage`, `RegisterPage`, `OwnerDashboardPage`, and `ListingFormPage`.
- Note: runtime testing pending Node.js and MySQL installation.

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
