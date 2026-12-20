# Development

## Setup

1. Install dependencies with `npm ci`.
2. Copy `.env.example` to `.env.local` and fill in the values described in [configuration.md](configuration.md).
3. Run `npm run dev` and open http://localhost:3000.

The landing page does not need database access. Use [`GET /api/health`](api.md#get-apihealth) to confirm the database connection.

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run typecheck` | Type-check without emitting files |

## Validation

Before submitting changes, run:

```sh
npm run typecheck
npm run build
```

Code changes should follow [architecture.md](architecture.md).
