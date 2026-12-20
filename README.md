# foraging_tracking
You're welcome JD

A minimal Next.js App Router site written in TypeScript and hosted on Vercel.

## Local development

1. Install dependencies with `npm ci`.
2. Copy `.env.example` to `.env.local` and set `TURSO_AUTH_TOKEN` to a token for the existing Turso database. Keep the token out of Git.
3. Run `npm run dev` and open http://localhost:3000.

The landing page does not require database access. `GET /api/health` runs a read-only `SELECT 1` against Turso and returns `200` if it connects or `503` if the database is unavailable or not configured. No schema or migrations are required.

For Vercel, set `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN` in the project's Production environment, then deploy with `vercel deploy --prod`. Store the token as a Secret. A read-only token is sufficient for the starter.
