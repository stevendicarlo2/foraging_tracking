# Configuration

The app reads configuration from environment variables. Locally they come from `.env.local` (start from `.env.example`); on Vercel they are set per environment as described in [deployment.md](deployment.md).

| Variable | Required | Description |
|---|---|---|
| `TURSO_DATABASE_URL` | Yes, for database access | libSQL URL of the existing Turso database. `.env.example` contains the current value. |
| `TURSO_AUTH_TOKEN` | Yes, for database access | Turso auth token. A read-only token is sufficient today. Never commit it. |

Only [`lib/db/client.ts`](../lib/db/client.ts) reads these variables. No schema or migrations are required yet.
