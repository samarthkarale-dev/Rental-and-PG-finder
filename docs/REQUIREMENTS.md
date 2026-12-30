# Requirements Specification

## 1. Project Purpose

**Rental and PG Finder** helps students and working professionals find verified rooms, flats, and PG accommodations across Indian cities, while giving property owners a simple dashboard to publish and manage their listings.

## 2. User Roles

- **Guest (not logged in)**: Can browse approved listings, apply search/filters, and view listing details. Cannot see owner phone numbers, save listings, send enquiries, review, or report.
- **Tenant**: Registers and logs in to save listings, view owner phone numbers, send enquiries, write reviews, and report listings.
- **Owner**: Registers and logs in to create, edit, and delete their own listings, upload/remove photos, and reply to tenant enquiries.
- **Admin**: Logs in with a seeded account to approve/reject listings, enable/disable user accounts, and handle listing reports.

## 3. Functional Requirements

### Authentication & Accounts
- FR-1: Users can register as `tenant` or `owner` with full name, email, 10-digit phone number, and password (min 8 characters).
- FR-2: `admin` accounts cannot be created through public registration.
- FR-3: Users can log in with email and password and receive a JWT token.
- FR-4: Disabled users (`is_active = 0`) cannot log in or access protected routes.
- FR-5: Authenticated users can fetch their own profile (`GET /api/auth/me`).

### Listings & Images (Owner)
- FR-6: Owners can create a new listing with title, description, property type, sharing type, gender preference, furnishing, food availability, rent (₹), deposit (₹), city, locality, address, availability date, and amenities.
- FR-7: New listings start with `approval_status = 'pending'` until reviewed by an admin.
- FR-8: Owners can edit or delete only their own listings.
- FR-9: Owners can upload up to 5 images per listing (JPG, PNG, or WebP, max 5 MB each) and delete their own listing's images.
- FR-10: Owners can mark a listing as available or unavailable.

### Search, Filters & Details (Public)
- FR-11: Public listings feed shows only `approval_status = 'approved'` listings.
- FR-12: Users can filter listings by: city, locality, min/max rent, property type, sharing type, gender preference, furnishing, food availability, and amenities.
- FR-13: Results support pagination and sorting (newest, rent low-to-high, rent high-to-low).
- FR-14: Listing details display photos, full details, amenities, average rating, reviews, and availability.
- FR-15: Owner's phone number is returned and displayed **only** to logged-in users.

### Saved Listings, Enquiries, Reviews & Reports (Tenant / Owner)
- FR-16: Tenants can save and unsave approved listings and view their saved list.
- FR-17: Tenants can send an enquiry on an approved listing and view their sent enquiries.
- FR-18: Owners can view enquiries received for their listings and post a reply.
- FR-19: Tenants can add, edit, or delete one review (rating 1–5 and comment) per approved listing.
- FR-20: Tenants can report a listing with a reason and optional details.

### Admin Panel
- FR-21: Admins can list all listings filtered by status (`pending`, `approved`, `rejected`) and approve or reject them with an optional rejection reason.
- FR-22: Admins can list all users and toggle `is_active` (cannot disable themselves).
- FR-23: Admins can view all reports and update status (`reviewed` or `dismissed`) with an optional admin note.

## 4. Non-Functional Requirements

- **Security**: Passwords hashed with `bcrypt`; parameterised SQL queries only; server-side input validation; role and ownership checks on every protected route; upload MIME type and size restrictions; secrets stored in `.env`.
- **Usability**: Clean, responsive layout for desktop and mobile; labelled form inputs; clear loading, empty, and error states; accessible colour contrast and keyboard navigation.
- **Maintainability**: One responsibility per file, files kept under ~200 lines where practical, consistent naming, clear separation of routes, controllers, models, middleware, and validators.
- **Performance**: Indexed search columns in MySQL and paginated API responses.
- **Portability**: Runs locally on Windows, macOS, or Linux using Node.js, npm, and MySQL.
