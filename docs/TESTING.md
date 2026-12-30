# Testing Plan & Results

Actual results will be filled in strictly after executing each test against the running application.

## Phase 1: Database & Documentation Verification

| ID | Test Case | Expected Result | Actual Result |
| -- | --------- | --------------- | ------------- |
| T-01 | Inspect `database/schema.sql` syntax and table relationships | All 9 tables, PKs, FKs, ENUMs, CHECKs, and indexes defined cleanly | Pass (reviewed) |
| T-02 | Import `database/schema.sql` into MySQL | Creates `rental_pg_finder` with 9 tables and no errors | Untested (MySQL 8.4 installed, service not yet configured) |
| T-03 | Import `database/seed.sql` into MySQL | Inserts amenities, 5 users, 10 listings, and sample related records | Untested (MySQL 8.4 installed, service not yet configured) |

## Build & Load Verification (Executed)

| ID | Check | Result |
| -- | ----- | ------ |
| B-01 | `server/` `npm.cmd install` | Pass (199 packages installed on Node.js v26.15.1) |
| B-02 | `client/` `npm.cmd install` | Pass (70 packages installed on Node.js v26.15.1) |
| B-03 | Load Express app (`require('./src/app')`) | Pass (`SERVER_LOAD_OK`) |
| B-04 | `bcrypt.hash('DemoPass@123', 10)` | Pass (`BCRYPT_OK`) |
| B-05 | Frontend production build (`npm.cmd run build`) | Pass (1631 modules transformed in 3.72s, 0 errors) |

## Phase 2: Authentication (Code Complete, Runtime Pending)

| ID | Test Case | Expected Result | Actual Result |
| -- | --------- | --------------- | ------------- |
| T-04 | Register new tenant with valid data | `201 Created`, password hashed in DB | Untested (Node.js & MySQL not installed) |
| T-05 | Register with duplicate email | `409 Conflict` | Untested (Node.js & MySQL not installed) |
| T-06 | Register with `role: "admin"` | `400 Bad Request` | Untested (Node.js & MySQL not installed) |
| T-07 | Login with valid credentials | `200 OK` with JWT and user object | Untested (Node.js & MySQL not installed) |
| T-08 | Login with wrong password | `401 Unauthorized` | Untested (Node.js & MySQL not installed) |
| T-09 | Access `/api/auth/me` without token | `401 Unauthorized` | Untested (Node.js & MySQL not installed) |

## Phase 3: Listings & Uploads (Code Complete, Runtime Pending)

| ID | Test Case | Expected Result | Actual Result |
| -- | --------- | --------------- | ------------- |
| T-10 | Owner creates listing | `201 Created` with `approval_status = 'pending'` | Untested (Node.js & MySQL not installed) |
| T-11 | Tenant tries to create listing | `403 Forbidden` | Untested (Node.js & MySQL not installed) |
| T-12 | Owner tries to edit another owner's listing | `403 Forbidden` | Untested (Node.js & MySQL not installed) |
| T-13 | Upload valid JPG/PNG/WebP image under 5 MB | `201 Created`, file saved in `server/uploads/` | Untested (Node.js & MySQL not installed) |
| T-14 | Upload invalid file type (e.g., `.txt` or `.exe`) | `400 Bad Request`, rejected by Multer | Untested (Node.js & MySQL not installed) |

## Phase 4–6: Search, Interactions & Admin (Code Partial, Runtime Pending)

| ID | Test Case | Expected Result | Actual Result |
| -- | --------- | --------------- | ------------- |
| T-15 | Guest views listing details | Owner phone is hidden (`null`) | Untested (Node.js & MySQL not installed) |
| T-16 | Logged-in tenant views listing details | Owner phone is visible | Untested (Node.js & MySQL not installed) |
| T-17 | Search returns only approved listings | Pending/rejected listings excluded | Untested (Node.js & MySQL not installed) |
| T-18 | Tenant saves and unsaves listing | Appears in `/saved` and removes cleanly | Untested (Node.js & MySQL not installed) |
| T-19 | Tenant sends enquiry, owner replies | Reply visible to tenant | Untested (Node.js & MySQL not installed) |
| T-20 | Admin approves pending listing | Listing becomes visible in public search | Untested (Node.js & MySQL not installed) |
| T-21 | Admin disables user | User can no longer log in | Untested (Node.js & MySQL not installed) |
