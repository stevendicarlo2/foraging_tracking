# Development

## Setup

1. Install dependencies with `npm ci`.
2. Copy `.env.example` to `.env.local` and fill in the values described in [configuration.md](configuration.md). Running `vercel env pull` fills in the Turso values.
3. Run `npm run dev` and open http://localhost:3001.

Use [`GET /api/health`](api.md#get-apihealth) to confirm the database connection. Sign-in also needs the Google OAuth client described in [auth.md](auth.md#google-oauth-client).

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run typecheck` | Type-check without emitting files |
| `npm run db:migrate` | Apply pending app migrations ([database.md](database.md#migrations)) |
| `npm run auth:migrate` | Create or update the auth tables in Turso ([auth.md](auth.md#database-tables)) |

## Validation

Before submitting changes, run:

```sh
npm run typecheck
npm run build
```

Code changes should follow [architecture.md](architecture.md).
