# System Architecture

## 1. High-Level Overview

The application uses a standard three-tier architecture:

1. **Presentation Tier (Client)**: React (Vite) single-page application using React Router and CSS Modules.
2. **Application Tier (Server)**: Node.js + Express REST API handling validation, authentication, authorization, business logic, and local image uploads.
3. **Data Tier (Database & Files)**: MySQL stores structured data; `server/uploads/` stores uploaded property images on disk.

```mermaid
flowchart LR
    Browser["React Client (Vite :5173)"] -->|JSON / Multipart HTTP + JWT| API["Express API (:5000)"]
    API -->|Parameterised SQL| DB[("MySQL Database")]
    API -->|Save / Serve Images| Disk["server/uploads/"]
```

## 2. Backend Request Lifecycle

Each request passes through clear, single-responsibility layers:

1. **Routes** (`server/src/routes/`): Map HTTP method + URL to middleware and controller.
2. **Middleware** (`server/src/middleware/`):
   - `auth.js`: Verifies JWT and attaches `req.user` (or `optionalAuth` for public routes that conditionally reveal the owner's phone number).
   - `role.js`: Ensures `req.user.role` matches the allowed roles for the endpoint.
   - `upload.js`: Configures Multer (JPG/PNG/WebP only, max 5 MB per file, safe generated filenames).
   - `errorHandler.js`: Central error handler returning consistent JSON error responses.
3. **Validators** (`server/src/validators/`): Check required fields, formats, enums, and numeric ranges before hitting the database.
4. **Controllers** (`server/src/controllers/`): Coordinate ownership checks, call models, and send HTTP responses.
5. **Models** (`server/src/models/`): Execute parameterised SQL queries using `mysql2` connection pool.

## 3. Frontend Structure

- `layouts/`: Shared navigation bar, footer, and page wrappers.
- `pages/`: One component per route (Home, ListingDetails, Login, Register, OwnerDashboard, ListingForm, SavedListings, Enquiries, AdminDashboard).
- `components/`: Reusable UI pieces (SearchBar, FilterSidebar, ListingCard, ImageGallery, RatingStars, StatusBadge, StateMessage).
- `context/AuthContext.jsx`: Stores current user and JWT token, exposes `login`, `register`, and `logout`.
- `services/`: Thin wrappers around native `fetch` that attach the JWT header and normalize API errors.
- `styles/`: Global design tokens (`variables.css`), base reset (`global.css`), and per-component `*.module.css`.

## 4. Key Data Flows

### Authentication
1. Client sends credentials to `POST /api/auth/login`.
2. Server checks email, verifies user is active, and compares password using `bcrypt.compare`.
3. Server signs a JWT containing `{ id, role }` and returns `{ token, user }`.
4. Client stores the token and sends `Authorization: Bearer <token>` on subsequent requests.

### Conditional Owner Phone Visibility
1. `GET /api/listings/:id` uses `optionalAuth` middleware.
2. If a valid JWT is present, the controller includes `owner.phone` in the response.
3. If no valid JWT is present, `owner.phone` is omitted (`null`) and the UI prompts the user to log in to view the number.

### Listing Approval Workflow
1. Owner creates a listing -> saved with `approval_status = 'pending'`.
2. Public search (`GET /api/listings`) always filters `WHERE approval_status = 'approved'`.
3. Admin reviews pending listings and calls `PATCH /api/admin/listings/:id/status` to approve or reject.
