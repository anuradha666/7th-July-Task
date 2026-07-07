# 7th July Task — User & Department Registration

Full-stack app: React frontend (`UI/`) + Express/TypeScript API (`backend/`) + PostgreSQL database.

## Structure

```
UI/         React + Vite + TypeScript frontend (registration forms)
backend/    Express + TypeScript API + PostgreSQL access
```

## Database

PostgreSQL 18 running locally. A dedicated database and login role were created for this app:

- Database: `registration_app`
- Role: `registration_app_user`
- Connection string is in `backend/.env` (`DATABASE_URL`)

Tables: `countries`, `states`, `department_statuses`, `departments`, `users`, `user_addresses`.
`countries`/`states` are seeded with all 250 countries and their states/provinces (via the
`country-state-city` package); `department_statuses` is seeded with the 5 statuses used by the
Department form.

## Running

**1. Backend (API + DB)**

```bash
cd backend
npm install          # first time only
npm run db:migrate   # creates tables (safe to re-run)
npm run db:seed      # seeds countries/states/statuses (safe to re-run, skips if already seeded)
npm run dev          # starts API on http://localhost:4000
```

**2. Frontend**

```bash
cd UI
npm install           # first time only
npm run dev           # starts Vite dev server on http://localhost:5173
```

Open http://localhost:5173, then use the User Registration, Department Registration, or View
Records links. The Country/State dropdowns and the Department Status dropdown are populated live
from the API; selecting a country loads that country's states. Submitting a form POSTs to the
backend and persists the record in PostgreSQL. The Records page reads back `GET /api/departments`
and `GET /api/users` and lists everything saved so far.

Postal codes accept any country's format (3-10 characters, letters/digits/spaces/hyphens) rather
than being restricted to the Indian 6-digit PIN code format, since Country is a global dropdown.

## API endpoints

| Method | Path                      | Purpose                                    |
|--------|---------------------------|---------------------------------------------|
| GET    | `/api/countries`          | List all countries                           |
| GET    | `/api/states?country=IN`  | List states for a country (name or ISO2)     |
| GET    | `/api/department-statuses`| List department status options               |
| GET    | `/api/departments`        | List registered departments                   |
| POST   | `/api/departments`        | Create a department                           |
| GET    | `/api/users`              | List registered users (with addresses)       |
| POST   | `/api/users`              | Create a user (with one or more addresses)   |

## Environment variables

- `backend/.env` — `PORT`, `DATABASE_URL`, `CORS_ORIGIN` (see `backend/.env.example`)
- `UI/.env` — `VITE_API_URL` (defaults to `http://localhost:4000/api`)
