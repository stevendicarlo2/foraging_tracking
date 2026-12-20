# Deployment

The app is hosted on Vercel in the `pdx1` region (see `vercel.json`).

1. In the Vercel project's Production environment, set the variables listed in [configuration.md](configuration.md). Store `TURSO_AUTH_TOKEN` as a Secret.
2. Deploy with `vercel deploy --prod`.
3. Verify with [`GET /api/health`](api.md#get-apihealth) on the production URL.
