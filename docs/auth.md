# Authentication

Users sign in with Google through [Better Auth](https://better-auth.com/docs), a library that runs inside the app. Users and sessions are stored in the app's own Turso database, so no hosted auth service is involved.

## How it works

1. The **Sign in with Google** button sends the user to Google.
2. Google redirects back to `/api/auth/callback/google`.
3. Better Auth verifies the response, creates or updates the user, and sets a session cookie.
4. Server code reads the signed-in user with `getCurrentUser()`.

## Code layout

Following [architecture.md](architecture.md), only `lib/auth/` imports Better Auth. The rest of the app uses the small API below, so changing auth providers later only touches that folder.

| File | Purpose |
|---|---|
| [`lib/auth/config.ts`](../lib/auth/config.ts) | Better Auth options: database, Google provider, and session settings |
| [`lib/auth/server.ts`](../lib/auth/server.ts) | Server instance (`getAuth()`) and the request handler used by [`/api/auth/*`](api.md#apiauth) |
| [`lib/auth/session.ts`](../lib/auth/session.ts) | `getCurrentUser()`: the signed-in user, or `null` |
| [`lib/auth/client.ts`](../lib/auth/client.ts) | Browser actions: `signInWithGoogle()` and `signOut()` |
| [`components/auth/`](../components/auth) | Sign-in and sign-out buttons |
| [`scripts/auth-cli.ts`](../scripts/auth-cli.ts) | Entry point for the Better Auth schema CLI |

## Signed-in pages

The home page is public. The [account page](../app/account/page.tsx) shows the user's details and a sign-out button, or a sign-in button when nobody is signed in. Pages that require a user check for one and show a sign-in prompt or redirect:

```tsx
const user = await getCurrentUser();
if (!user) redirect("/account");
```

Domain data should reference users by `user.id`.

## Database tables

Better Auth uses the `user`, `session`, `account`, and `verification` tables. Create or update them with `npm run auth:migrate`, which reads `.env.local` and needs a Turso token with write access. Run it again whenever `lib/auth/config.ts` changes in a way that affects the schema, such as adding a plugin.

## Google OAuth client

Google sign-in needs an OAuth client, which registers the app with Google:

1. In the [Google Cloud Console](https://console.cloud.google.com/apis/credentials), configure the OAuth consent screen, then create an **OAuth client ID** of type **Web application**.
2. Add these **Authorized redirect URIs**:
   - `http://localhost:3001/api/auth/callback/google`
   - `https://foraging-tracking.vercel.app/api/auth/callback/google`
3. Put the client ID and secret in the environment variables listed in [configuration.md](configuration.md).

While the consent screen is in **Testing** mode, only the test users listed there can sign in.

Sign-in does not work on preview deployments, because their URLs are not registered redirect URIs.
