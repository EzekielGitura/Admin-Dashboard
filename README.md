# Sprint Care Auto Dashboard

Garage management dashboard for Sprint Care Auto.

Current scope:

- Mechanics, car wash, parking, inventory, staff, customers, payments, bookings, and reports.
- Frontend-only seeded data while the backend and Neon Postgres schema are planned.
- No login or authentication has been added.

Planned deployment direction:

- Frontend: Netlify
- Backend API: Vercel serverless functions in `api/`
- Database: Neon Postgres

Backend setup:

- Set `DATABASE_URL` on Vercel to the Neon pooled Postgres connection string.
- Run `db/schema.sql` against Neon before using the data endpoints.
- Health check: `/api/health`
- Resource endpoint: `/api/records?resource=mechanics`
