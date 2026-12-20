# Architecture

The app is split into layers so rendering code never contains business logic and business logic never depends on React or HTTP details.

## Layout

| Path | Layer | Responsibility |
|---|---|---|
| `app/` | Presentation and transport | Next.js pages, layouts, styles, and route handlers |
| `components/` | Presentation | Reusable React components, grouped by feature (for example `components/auth/`, `components/layout/`) |
| `lib/<domain>/` | Business logic | Domain operations, such as [`lib/health/`](../lib/health) and [`lib/foraging/`](../lib/foraging) ([finds.md](finds.md)) |
| `lib/auth/` | Business logic | Sign-in and sessions; the only code that uses Better Auth ([auth.md](auth.md)) |
| `lib/theme/` | Business logic | Theme preference parsing and storage ([ui.md](ui.md#light-and-dark-mode)) |
| `lib/db/` | Infrastructure | Database client creation ([Turso](configuration.md)) |
| `db/migrations/` | Infrastructure | SQL migrations for app tables ([database.md](database.md)) |
| `lib/site.ts` | Content | Site name, copy, and menu links shared by pages and metadata |
| `scripts/` | Tooling | Command-line entry points, such as the migration runner and auth schema CLI config |

## Dependency rules

- `app/` and `components/` may import from `lib/`; `lib/` must never import from `app/` or `components/`.
- Pages and components only render data. Fetching, validation, and calculations belong in `lib/`.
- Route handlers and server actions are thin adapters: parse the request, call a `lib/` function, and map its result to a response. HTTP status codes, response shapes, and redirects stay in the adapter.
- Only `lib/db/` creates database clients for the app. Domain modules call it rather than using `@libsql/client` directly.
- Only `lib/auth/` imports the auth library. Everything else uses `getCurrentUser()`, `signInWithGoogle()`, and `signOut()`.
- Modules that touch secrets or the database import `server-only` so they cannot be bundled into client code. The exception is `lib/auth/config.ts`, which the auth CLI must load; import it only through `lib/auth/server.ts`.
- Import across directories with the `@/` alias (for example `@/lib/db/client`), not long relative paths.

## Adding a feature

1. Put the domain logic in a new or existing `lib/<domain>/` module with typed inputs and outputs.
2. Expose it through a page in `app/` or a route handler in `app/api/`.
3. Extract presentational pieces into `components/` once they are reused or a page becomes hard to read.
4. Document new endpoints in [api.md](api.md) and new environment variables in [configuration.md](configuration.md).
