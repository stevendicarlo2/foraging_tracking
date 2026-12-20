# Analytics

The site uses [Vercel Web Analytics](https://vercel.com/docs/analytics) to count page views and visitors.

- Web Analytics is enabled in the Vercel project's Analytics tab.
- `<Analytics />` from `@vercel/analytics/next` is rendered once in [`app/layout.tsx`](../app/layout.tsx), so every page is tracked automatically.
- Data is collected only from Vercel deployments, not local development. No environment variables are needed.

## Custom events

To record a user action, call `track("event_name", { ...properties })` from `@vercel/analytics` in client code, or from `@vercel/analytics/server` in server code. Keep event names and properties defined in `lib/`, per [architecture.md](architecture.md#dependency-rules), so components only trigger them.
