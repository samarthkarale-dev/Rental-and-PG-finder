# API Reference

Base URL: `http://localhost:5000/api`

All responses return JSON. Errors follow one consistent shape:

```json
{
  "error": "Human-readable error message",
  "details": ["Optional field-level validation messages"]
}
```

Protected routes require the header: `Authorization: Bearer <token>`.

## 1. Health Check

| Method | Endpoint | Access | Description |
| ------ | -------- | ------ | ----------- |
| GET | `/health` | Public | Confirms API server status |

## 2. Authentication

| Method | Endpoint | Access | Description |
| ------ | -------- | ------ | ----------- |
| POST | `/auth/register` | Public | Register as `tenant` or `owner` |
| POST | `/auth/login` | Public | Login and receive JWT |
| GET | `/auth/me` | Logged-in | Fetch current user profile |

**POST `/auth/register` Request:**
```json
{
  "fullName": "Amit Sharma",
  "email": "amit@example.in",
  "phone": "9876543210",
  "password": "Password@123",
  "role": "tenant"
}
```

**POST `/auth/login` Response (`200 OK`):**
```json
{
  "token": "<jwt-token>",
  "user": {
    "id": 4,
    "fullName": "Amit Sharma",
    "email": "amit@example.in",
    "phone": "9876543210",
    "role": "tenant"
  }
}
```

## 3. Listings & Images

| Method | Endpoint | Access | Description |
| ------ | -------- | ------ | ----------- |
| GET | `/listings` | Public | Search/filter approved listings (paginated) |
| GET | `/listings/amenities` | Public | List all available amenities |
| GET | `/listings/:id` | Public (optional auth) | Listing details; owner phone shown only if logged in |
| GET | `/listings/owner/mine` | Owner | Current owner's listings (all statuses) |
| POST | `/listings` | Owner | Create new listing (`pending` status) |
| PUT | `/listings/:id` | Owner (own) | Update listing |
| DELETE | `/listings/:id` | Owner (own) | Delete listing and its uploaded image files |
| POST | `/listings/:id/images` | Owner (own) | Upload 1–5 images (`multipart/form-data`, field `images`) |
| DELETE | `/listings/:id/images/:imageId` | Owner (own) | Delete one image |

**Query parameters for `GET /listings`:**
`city`, `locality`, `minRent`, `maxRent`, `propertyType`, `sharingType`, `genderPreference`, `furnishing`, `foodAvailable`, `amenities` (comma-separated IDs), `sort` (`newest`, `rent_asc`, `rent_desc`), `page`, `limit`.

## 4. Saved Listings

| Method | Endpoint | Access | Description |
| ------ | -------- | ------ | ----------- |
| GET | `/saved` | Tenant | Get current tenant's saved listings |
| POST | `/saved/:listingId` | Tenant | Save an approved listing |
| DELETE | `/saved/:listingId` | Tenant | Remove a saved listing |

## 5. Enquiries

| Method | Endpoint | Access | Description |
| ------ | -------- | ------ | ----------- |
| POST | `/enquiries` | Tenant | Send enquiry on an approved listing |
| GET | `/enquiries/sent` | Tenant | View enquiries sent by current tenant |
| GET | `/enquiries/received` | Owner | View enquiries on current owner's listings |
| PATCH | `/enquiries/:id/reply` | Owner (own listing) | Reply to an enquiry |

## 6. Reviews

| Method | Endpoint | Access | Description |
| ------ | -------- | ------ | ----------- |
| GET | `/listings/:id/reviews` | Public | Get reviews and average rating for a listing |
| POST | `/listings/:id/reviews` | Tenant | Add a review (1–5 rating, comment) |
| PUT | `/reviews/:id` | Tenant (own) | Update own review |
| DELETE | `/reviews/:id` | Tenant (own) | Delete own review |

## 7. Reports

| Method | Endpoint | Access | Description |
| ------ | -------- | ------ | ----------- |
| POST | `/reports` | Tenant | Report an approved listing |

## 8. Admin

| Method | Endpoint | Access | Description |
| ------ | -------- | ------ | ----------- |
| GET | `/admin/stats` | Admin | Counts of users, listings by status, pending reports |
| GET | `/admin/listings` | Admin | All listings (filter by `status`) |
| PATCH | `/admin/listings/:id/status` | Admin | Approve or reject listing (`status`, `rejectionReason`) |
| GET | `/admin/users` | Admin | List all users |
| PATCH | `/admin/users/:id/status` | Admin | Enable or disable user (`isActive`) |
| GET | `/admin/reports` | Admin | List all reports (filter by `status`) |
| PATCH | `/admin/reports/:id/status` | Admin | Update report status (`reviewed` or `dismissed`, `adminNote`) |
