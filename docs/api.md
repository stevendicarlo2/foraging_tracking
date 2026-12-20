# API

Route handlers live in `app/api/` and delegate to `lib/` as described in [architecture.md](architecture.md#dependency-rules).

## `GET /api/health`

Runs a read-only `SELECT 1` against Turso. Logic lives in [`lib/health/database.ts`](../lib/health/database.ts).

| Status | Body | Meaning |
|---|---|---|
| `200` | `{ "database": "connected" }` | Database is reachable |
| `503` | `{ "database": "unavailable" }` | Database is unreachable or [not configured](configuration.md) |

Each check records the `turso.health_check` and `turso.health_check.duration_ms` Vercel custom metrics, tagged with `outcome`.

## `/api/auth/*`

Better Auth's endpoints, including the Google sign-in redirect and callback, session lookup, and sign-out. Requests are passed to `handleAuthRequest` in [`lib/auth/server.ts`](../lib/auth/server.ts); see [auth.md](auth.md). `GET /api/auth/ok` returns `{ "ok": true }` when the handler is running.
