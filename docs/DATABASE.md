# Database Design

Database name: `rental_pg_finder` (MySQL 8+, `utf8mb4` character set, `InnoDB` engine).

## 1. Entity-Relationship Diagram

```mermaid
erDiagram
    users ||--o{ listings : owns
    users ||--o{ saved_listings : saves
    users ||--o{ enquiries : sends
    users ||--o{ reviews : writes
    users ||--o{ reports : submits

    listings ||--o{ listing_images : has
    listings ||--o{ listing_amenities : has
    amenities ||--o{ listing_amenities : included_in
    listings ||--o{ saved_listings : saved_by
    listings ||--o{ enquiries : receives
    listings ||--o{ reviews : receives
    listings ||--o{ reports : flagged_in
```

## 2. Tables Overview

### `users`
Stores tenants, owners, and admins in a single table differentiated by `role`.
- `id` (INT, PK, AI)
- `full_name` (VARCHAR 100)
- `email` (VARCHAR 120, UNIQUE)
- `phone` (VARCHAR 15)
- `password_hash` (VARCHAR 255) — `bcrypt` hash, never plain text
- `role` (ENUM: `tenant`, `owner`, `admin`)
- `is_active` (TINYINT 1, default 1)
- `created_at`, `updated_at` (TIMESTAMP)

### `listings`
Stores room, flat, and PG listings published by owners.
- `id` (INT, PK, AI)
- `owner_id` (INT, FK -> `users.id` ON DELETE CASCADE)
- `title` (VARCHAR 150)
- `description` (TEXT)
- `property_type` (ENUM: `room`, `flat`, `pg`)
- `sharing_type` (ENUM: `single`, `double`, `triple`, `entire`)
- `gender_preference` (ENUM: `any`, `male`, `female`)
- `furnishing` (ENUM: `unfurnished`, `semi_furnished`, `furnished`)
- `food_available` (ENUM: `none`, `optional`, `included`)
- `rent` (INT UNSIGNED) — monthly rent in ₹
- `deposit` (INT UNSIGNED) — security deposit in ₹
- `city` (VARCHAR 80)
- `locality` (VARCHAR 120)
- `address` (VARCHAR 255)
- `available_from` (DATE)
- `is_available` (TINYINT 1, default 1)
- `approval_status` (ENUM: `pending`, `approved`, `rejected`, default `pending`)
- `rejection_reason` (VARCHAR 255, NULL)
- `created_at`, `updated_at` (TIMESTAMP)

### `listing_images`
Stores relative paths to uploaded image files in `server/uploads/`.
- `id` (INT, PK, AI)
- `listing_id` (INT, FK -> `listings.id` ON DELETE CASCADE)
- `file_name` (VARCHAR 255)
- `file_path` (VARCHAR 255)
- `is_primary` (TINYINT 1, default 0)
- `sort_order` (TINYINT UNSIGNED, default 0)
- `created_at` (TIMESTAMP)

### `amenities` & `listing_amenities`
Normalizes amenities as a many-to-many relationship (3NF).
- `amenities`: `id` (INT, PK, AI), `name` (VARCHAR 60, UNIQUE)
- `listing_amenities`: composite PK (`listing_id`, `amenity_id`), both FKs with `ON DELETE CASCADE`

### `saved_listings`
Tracks listings bookmarked by tenants.
- Composite PK (`tenant_id`, `listing_id`), preventing duplicate saves
- `created_at` (TIMESTAMP)

### `enquiries`
Tracks messages sent by tenants to owners about a listing.
- `id` (INT, PK, AI)
- `listing_id` (INT, FK -> `listings.id` ON DELETE CASCADE)
- `tenant_id` (INT, FK -> `users.id` ON DELETE CASCADE)
- `message` (TEXT)
- `owner_reply` (TEXT, NULL)
- `status` (ENUM: `open`, `replied`, `closed`, default `open`)
- `created_at` (TIMESTAMP)
- `replied_at` (TIMESTAMP, NULL)

### `reviews`
Stores tenant ratings (1–5) and comments.
- `id` (INT, PK, AI)
- `listing_id` (INT, FK -> `listings.id` ON DELETE CASCADE)
- `tenant_id` (INT, FK -> `users.id` ON DELETE CASCADE)
- `rating` (TINYINT UNSIGNED, CHECK 1–5)
- `comment` (TEXT)
- `created_at`, `updated_at` (TIMESTAMP)
- UNIQUE (`listing_id`, `tenant_id`) — one review per tenant per listing

### `reports`
Stores user reports against suspicious or inaccurate listings.
- `id` (INT, PK, AI)
- `listing_id` (INT, FK -> `listings.id` ON DELETE CASCADE)
- `reporter_id` (INT, FK -> `users.id` ON DELETE CASCADE)
- `reason` (VARCHAR 100)
- `details` (TEXT, NULL)
- `status` (ENUM: `pending`, `reviewed`, `dismissed`, default `pending`)
- `admin_note` (VARCHAR 255, NULL)
- `created_at` (TIMESTAMP)

## 3. Indexes

- `listings`: indexed on `(approval_status, is_available)`, `(city, locality)`, `rent`, `property_type`, and `owner_id` to keep search filters fast.
- `users`: unique index on `email`, index on `role`.
- `enquiries`: indexed on `listing_id` and `tenant_id`.
- `reports`: indexed on `status`.

## 4. Schema Files

- `database/schema.sql`: Drops nothing destructively by default; uses `CREATE DATABASE IF NOT EXISTS` and `CREATE TABLE IF NOT EXISTS`.
- `database/seed.sql`: Inserts sample amenities, demo users, 10 Indian listings (mix of approved, pending, and rejected), links amenities, and adds sample saved listings, enquiries, reviews, and a report.
