# Viva Notes

A concise guide to help explain the design, code, and decisions during the Diploma CSE final year viva.

## 1. Why This Tech Stack?

- **React (Vite) + CSS Modules**: Fast dev server, reusable components, and scoped CSS that prevents style clashes without heavy frameworks.
- **Node.js + Express**: Uses JavaScript on both frontend and backend, making the codebase easy to learn and maintain.
- **MySQL**: Relational data (users, listings, amenities, enquiries, reviews) fits foreign keys and joins naturally.

## 2. Database Normalization (3NF)

- **1NF**: Every column holds atomic values (e.g., amenities are not stored as comma-separated text in `listings`).
- **2NF**: Join tables (`listing_amenities`, `saved_listings`) use composite primary keys with no partial dependencies.
- **3NF**: User details live only in `users`; `listings` stores only `owner_id` (foreign key).

## 3. Security Practices Used

- **Password hashing (`bcrypt`)**: Converts passwords into salted one-way hashes so plain passwords are never stored.
- **Parameterised SQL (`?` placeholders)**: Prevents SQL injection because user input is treated strictly as data, never executable SQL.
- **JWT + Role/Ownership checks**: Verifies *who* the user is (authentication), *what role* they have (authorization), and *whether they own* the record before allowing updates or deletes.
- **Owner phone privacy**: `GET /api/listings/:id` uses optional JWT verification so guests cannot scrape owners' phone numbers.
- **Multer upload limits**: Allows only JPG/PNG/WebP images up to 5 MB and generates unique filenames to prevent overwriting or script uploads.

## 4. Likely Viva Questions & Short Answers

**Q: What is the difference between Authentication and Authorization?**
A: Authentication verifies *who you are* (login with email/password -> JWT). Authorization verifies *what you can do* (e.g., only an `owner` can create listings, and only the listing's own owner can edit it).

**Q: Why is there a separate `listing_amenities` table instead of a text column?**
A: Storing amenities in a separate join table follows normalization (many-to-many relationship) and makes filtering listings by multiple amenities reliable and fast with SQL joins.

**Q: Why do new listings start as `pending`?**
A: To prevent spam or fake listings from appearing immediately. An admin reviews and approves them first.

**Q: Why not store uploaded images inside the database as BLOBs?**
A: Storing image files on disk (`server/uploads/`) and only saving their relative file paths in MySQL keeps the database smaller, faster to back up, and simpler to serve over HTTP.

**Q: What is a REST API?**
A: An architectural style using standard HTTP methods (`GET` read, `POST` create, `PUT`/`PATCH` update, `DELETE` remove) and status codes (`200`, `201`, `400`, `401`, `403`, `404`, `500`) with JSON data.
