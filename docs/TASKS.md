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
- [ ] Configure Multer upload middleware (type, size, safe filenames)
- [ ] Implement Owner CRUD API for listings and images
- [ ] Initialize `client/` with Vite, React Router, CSS tokens, and `lucide-react`
- [ ] Build shared layout, AuthContext, Login/Register pages
- [ ] Build Owner Dashboard and Listing Form (create/edit/delete/photos)
- [ ] Run and test end-to-end

## Phase 4: Search & Filters
- [ ] Implement filtered, sorted, paginated `GET /api/listings`
- [ ] Implement `GET /api/listings/:id` with optional auth for owner phone
- [ ] Build Home page leading with search bar and listings grid
- [ ] Build responsive FilterSidebar (all 9 filters)
- [ ] Build Listing Details page with gallery and login-gated phone number
- [ ] Run and test end-to-end

## Phase 5: Saved Listings, Enquiries, Reviews & Reports
- [ ] Implement Saved Listings API and Tenant Saved page
- [ ] Implement Enquiries API and Tenant/Owner Enquiries view
- [ ] Implement Reviews API and rating/review section on Listing Details
- [ ] Implement Reports API and report modal on Listing Details
- [ ] Run and test end-to-end

## Phase 6: Admin Panel
- [ ] Implement Admin APIs (stats, listings approval, users toggle, reports)
- [ ] Build Admin Dashboard with tabs for Listings, Users, and Reports
- [ ] Run and test end-to-end

## Phase 7: Testing, UI Polish & Final Documentation
- [ ] Run full test checklist in `docs/TESTING.md` and record actual results
- [ ] Mobile responsiveness and keyboard accessibility pass
- [ ] Final review of `README.md`, `docs/VIVA_NOTES.md`, and `docs/CHANGELOG.md`
