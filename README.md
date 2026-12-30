# Rental and PG Finder

A full-stack web application for finding rooms, flats, and PGs (Paying Guest accommodations) and allowing property owners to list them. Built as a Diploma CSE final year project with simple, readable, viva-ready code.

## Features by Role

- **Tenant**: Register, search and filter listings, view full details (including owner phone when logged in), save listings, send enquiries, post reviews, and report suspicious listings.
- **Owner**: Add, edit, and delete property listings, upload up to 5 photos per listing, and reply to tenant enquiries.
- **Admin**: Approve or reject pending listings, enable or disable user accounts, and review or dismiss listing reports.

## Tech Stack

- **Frontend**: React (Vite), React Router, plain CSS with CSS Modules, `lucide-react` icons
- **Backend**: Node.js, Express, REST API, `cors`, `dotenv`
- **Database**: MySQL (`mysql2` driver with parameterised queries)
- **Authentication**: JWT (`jsonwebtoken`) and `bcrypt` password hashing
- **Image Uploads**: Multer (stored locally in `server/uploads/`)

## Out of Scope

Online payments, live chat, AI recommendations, and mobile apps are intentionally excluded from this version.

## Project Structure

```text
Rental-and-PG-finder/
  README.md
  .gitignore
  docs/             # Requirements, design, DB, API, UI, tasks, testing, viva notes
  database/
    schema.sql      # MySQL table definitions and indexes
    seed.sql        # Realistic Indian sample data (demo accounts and listings)
  server/
    src/
      config/       # Database pool and environment setup
      routes/       # Express route definitions
      controllers/  # Request/response handling
      models/       # Parameterised SQL queries
      middleware/   # Auth, role checks, Multer uploads, central error handler
      validators/   # Input validation functions
      utils/        # Shared helpers
    uploads/        # Local uploaded images (.gitkeep tracked, images ignored)
  client/
    src/
      assets/
      components/
      pages/
      layouts/
      services/
      hooks/
      context/
      styles/
      utils/
```

## Prerequisites

- Node.js (v18 or newer) and npm
- MySQL Server (v8.0+ or MariaDB via XAMPP/WAMP)
- Git

## Setup Instructions

*(Backend and frontend packages will be added in Phases 2 and 3.)*

### 1. Database Setup

```bash
mysql -u root -p < database/schema.sql
mysql -u root -p rental_pg_finder < database/seed.sql
```

You can also import `database/schema.sql` and `database/seed.sql` using phpMyAdmin or MySQL Workbench.

### 2. Backend Setup

```bash
cd server
cp .env.example .env
# Edit .env with your MySQL credentials and a strong JWT_SECRET
npm install
npm run dev
```

On Windows PowerShell, use `copy .env.example .env`. The API server runs at `http://localhost:5000`.

### 3. Frontend Setup

```bash
cd client
npm install
npm run dev
```

The frontend runs at `http://localhost:5173` and proxies `/api` and `/uploads` requests to `http://localhost:5000`.

## Demo Logins (Seed Data)

Seed accounts are for **local testing and viva demonstration only**. Before logging in with seeded accounts, generate real `bcrypt` hashes inside `server/`:

```bash
npm run hash-password -- YourDemoPassword123
```

Paste the generated hash into `password_hash` inside `database/seed.sql` and re-import `database/seed.sql` (or run an `UPDATE users SET password_hash = '...'` query).

| Role   | Email                   | Intended Test Password |
| ------ | ----------------------- | ---------------------- |
| Admin  | admin@rentalfinder.in   | Set during Phase 2 seed generation |
| Owner  | rajesh.patil@example.in | Set during Phase 2 seed generation |
| Owner  | priya.nair@example.in   | Set during Phase 2 seed generation |
| Tenant | amit.sharma@example.in  | Set during Phase 2 seed generation |
| Tenant | sneha.kulkarni@example.in | Set during Phase 2 seed generation |

## Documentation Index

- [Requirements](docs/REQUIREMENTS.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Database Design](docs/DATABASE.md)
- [API Reference](docs/API.md)
- [UI Guidelines](docs/UI_GUIDELINES.md)
- [Task Checklist](docs/TASKS.md)
- [Testing Plan](docs/TESTING.md)
- [Viva Notes](docs/VIVA_NOTES.md)
- [Changelog](docs/CHANGELOG.md)
