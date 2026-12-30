# Testing Plan & Results

Actual results will be filled in strictly after executing each test against the running application.

## Phase 1: Database & Documentation Verification

| ID | Test Case | Expected Result | Actual Result |
| -- | --------- | --------------- | ------------- |
| T-01 | Inspect `database/schema.sql` syntax and table relationships | All 9 tables, PKs, FKs, ENUMs, CHECKs, and indexes defined cleanly | Pass (reviewed) |
| T-02 | Import `database/schema.sql` into MySQL | Creates `rental_pg_finder` with 9 tables and no errors | Pass (`TABLE_COUNT: 9`) |
| T-03 | Import `database/seed.sql` into MySQL | Inserts amenities, 5 users, 10 listings, and sample related records | Pass (`LISTINGS_COUNT: 10`, `DEMO_USERS_UPDATED: 5`) |

## Build & Load Verification (Executed)

| ID | Check | Result |
| -- | ----- | ------ |
| B-01 | `server/` `npm.cmd install` | Pass (199 packages installed on Node.js v26.15.1) |
| B-02 | `client/` `npm.cmd install` | Pass (70 packages installed on Node.js v26.15.1) |
| B-03 | Load Express app (`require('./src/app')`) | Pass (`SERVER_LOAD_OK`) |
| B-04 | `bcrypt.hash('DemoPass@123', 10)` | Pass (`BCRYPT_OK`) |
| B-05 | Frontend production build (`npm.cmd run build`) | Pass (1631 modules transformed in 3.72s, 0 errors) |

## Phase 2: Authentication (Verified Live)

| ID | Test Case | Expected Result | Actual Result |
| -- | --------- | --------------- | ------------- |
| T-04 | Register new tenant with valid data | `201 Created`, password hashed in DB | Untested (manual check) |
| T-05 | Register with duplicate email | `409 Conflict` | Untested (manual check) |
| T-06 | Register with `role: "admin"` | `400 Bad Request` | Pass (`400`) |
| T-07 | Login with valid credentials | `200 OK` with JWT and user object | Pass (`200`, JWT returned) |
| T-08 | Login with wrong password | `401 Unauthorized` | Pass (`401`) |
| T-09 | Access `/api/auth/me` without token | `401 Unauthorized` | Pass (`401`) |

## Phase 3: Listings & Uploads (Verified Role Check)

| ID | Test Case | Expected Result | Actual Result |
| -- | --------- | --------------- | ------------- |
| T-10 | Owner creates listing | `201 Created` with `approval_status = 'pending'` | Untested (manual check) |
| T-11 | Tenant tries to create listing | `403 Forbidden` | Pass (`403`) |
| T-12 | Owner tries to edit another owner's listing | `403 Forbidden` | Untested (manual check) |
| T-13 | Upload valid JPG/PNG/WebP image under 5 MB | `201 Created`, file saved in `server/uploads/` | Untested (manual check) |
| T-14 | Upload invalid file type (e.g., `.txt` or `.exe`) | `400 Bad Request`, rejected by Multer | Untested (manual check) |

## Phase 4–6: Search, Interactions & Admin (Verified Live)

| ID | Test Case | Expected Result | Actual Result |
| -- | --------- | --------------- | ------------- |
| T-15 | Guest views listing details | Owner phone is hidden (`null`) | Pass (`200`, phone is `null`) |
| T-16 | Logged-in tenant views listing details | Owner phone is visible | Pass (`200`, phone returned) |
| T-17 | Search returns only approved listings | Pending/rejected listings excluded | Pass (`200`, 7 approved returned) |
| T-18 | Tenant fetches saved listings | Returns bookmarked listings | Pass (`200`, 2 saved returned) |
| T-19 | Tenant fetches sent enquiries | Returns sent enquiries with replies | Pass (`200`, 1 enquiry returned) |
| T-20 | Admin stats endpoint returns real DB counts | `totalUsers`, `pendingListings`, `approvedListings`, `pendingReports` | Pass (`200`, `{"totalUsers":5,"pendingListings":2,"approvedListings":7,"pendingReports":1}`) |
| T-21 | Admin disables user | User can no longer log in | Untested (manual check) |
