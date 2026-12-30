# Task Checklist

Status legend: `[x]` Done | `[~]` In Progress | `[ ]` Pending

## Phase 1: Documentation & Database Design
- [x] Clone repository and set `main` branch
- [x] Add `.gitignore` and `server/uploads/.gitkeep`
- [x] Create `README.md`
- [x] Create all documentation files under `docs/`
- [x] Create `database/schema.sql`
- [x] Create `database/seed.sql`
- [x] User review and commit/push Phase 1

## Phase 2: Backend Setup & Authentication
- [x] Initialize `server/package.json` with required dependencies
- [x] Add `server/.env.example` and config module
- [x] Add MySQL connection pool (`server/src/config/db.js`)
- [x] Add central error handler and auth/role middleware
- [x] Implement `register`, `login`, and `me` endpoints with validators
- [x] Add `hash-password` helper script (`server/src/utils/hashPassword.js`)
- [ ] Run `npm install`, generate `bcrypt` seed hashes, and test auth routes (needs Node.js & MySQL)

## Phase 3: Listings & Image Upload
- [x] Configure Multer upload middleware (type, size, safe filenames)
- [x] Implement Owner CRUD API for listings and images
- [x] Initialize `client/` with Vite, React Router, CSS tokens, and `lucide-react`
- [x] Build shared layout, AuthContext, Login/Register pages
- [x] Build Owner Dashboard and Listing Form (create/edit/delete/photos)
- [ ] Run `npm install` in both `server/` & `client/` and test end-to-end (needs Node.js & MySQL)

## Phase 4: Search & Filters
- [x] Implement filtered, sorted, paginated `GET /api/listings`
- [x] Implement `GET /api/listings/:id` with optional auth for owner phone
- [x] Build Home page leading with search bar and listings grid
- [x] Build responsive FilterSidebar (all 9 filters)
- [x] Build Listing Details page with gallery and login-gated phone number
- [ ] Run and test end-to-end (needs Node.js & MySQL)

## Phase 5: Saved Listings, Enquiries, Reviews & Reports
- [x] Implement Saved Listings API and Tenant Saved page
- [x] Implement Enquiries API and Tenant/Owner Enquiries view
- [x] Implement Reviews API and rating/review section on Listing Details
- [x] Implement Reports API and report form on Listing Details
- [ ] Run and test end-to-end (needs Node.js & MySQL)

## Phase 6: Admin Panel
- [x] Implement Admin APIs (stats, listings approval, users toggle, reports)
- [x] Build Admin Dashboard with tabs for Listings, Users, and Reports
- [ ] Run and test end-to-end (needs Node.js & MySQL)

## Phase 7: Testing, UI Polish & Final Documentation
- [x] Add 404 fallback route (`NotFoundPage`)
- [x] Final review of `README.md`, `docs/TESTING.md`, `docs/VIVA_NOTES.md`, and `docs/CHANGELOG.md`
- [ ] Execute live test checklist in `docs/TESTING.md` after installing Node.js and MySQL locally
