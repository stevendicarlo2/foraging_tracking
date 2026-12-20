# Configuration

The app reads configuration from environment variables. Locally they come from `.env.local` (start from `.env.example`); on Vercel they are set per environment as described in [deployment.md](deployment.md).

| Variable | Description |
|---|---|
| `TURSO_DATABASE_URL` | libSQL URL of the Turso database. `.env.example` contains the current value. |
| `TURSO_AUTH_TOKEN` | Turso auth token. Must allow writes, because sign-in stores users and sessions. Never commit it. |
| `BETTER_AUTH_SECRET` | Random secret that signs session cookies. Generate with `openssl rand -base64 32`. Use a different value per environment. |
| `BETTER_AUTH_URL` | Public base URL of the app, such as `http://localhost:3001`. Leave unset for preview deployments. |
| `GOOGLE_CLIENT_ID` | Client ID of the Google OAuth client from [auth.md](auth.md#google-oauth-client). |
| `GOOGLE_CLIENT_SECRET` | Client secret of the same OAuth client. |

Only [`lib/db/client.ts`](../lib/db/client.ts) reads the Turso variables, and only [`lib/auth/config.ts`](../lib/auth/config.ts) reads the Google variables. Better Auth reads `BETTER_AUTH_SECRET` and `BETTER_AUTH_URL` itself.

Pages that don't use auth or the database work without these variables. Sign-in and the [health check](api.md#get-apihealth) need the Turso variables. Sign-in also needs the auth and Google variables.
