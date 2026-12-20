# Deployment

The app is hosted on Vercel in the `pdx1` region (see `vercel.json`) at https://foraging-tracking.vercel.app.

1. In the Vercel project's Production environment, set the variables listed in [configuration.md](configuration.md). Store secrets and tokens as Secrets, and set `BETTER_AUTH_URL` to `https://foraging-tracking.vercel.app`.
2. Make sure the database is up to date (`npm run auth:migrate`, then `npm run db:migrate`; see [database.md](database.md#migrations)) and the production redirect URI is registered with Google (see [auth.md](auth.md#google-oauth-client)).
3. Deploy with `vercel deploy --prod`.
4. Verify with [`GET /api/health`](api.md#get-apihealth) on the production URL, then sign in.
