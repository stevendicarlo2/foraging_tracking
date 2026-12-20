# Architecture

The app is split into layers so rendering code never contains business logic and business logic never depends on React or HTTP details.

## Layout

| Path | Layer | Responsibility |
|---|---|---|
| `app/` | Presentation and transport | Next.js pages, layouts, styles, and route handlers |
| `components/` | Presentation | Reusable React components (add when a UI piece is shared or grows large) |
| `lib/<domain>/` | Business logic | Domain operations, such as [`lib/health/`](../lib/health) |
| `lib/db/` | Infrastructure | Database client creation ([Turso](configuration.md)) |
| `lib/site.ts` | Content | Site name and copy shared by pages and metadata |

## Dependency rules

- `app/` and `components/` may import from `lib/`; `lib/` must never import from `app/` or `components/`.
- Pages and components only render data. Fetching, validation, and calculations belong in `lib/`.
- Route handlers are thin adapters: parse the request, call a `lib/` function, and map its result to an HTTP response. HTTP status codes and response shapes stay in the handler.
- Only `lib/db/` creates database clients. Domain modules call it rather than using `@libsql/client` directly.
- Modules that touch secrets or the database import `server-only` so they cannot be bundled into client code.
- Import across directories with the `@/` alias (for example `@/lib/db/client`), not long relative paths.

## Adding a feature

1. Put the domain logic in a new or existing `lib/<domain>/` module with typed inputs and outputs.
2. Expose it through a page in `app/` or a route handler in `app/api/`.
3. Extract presentational pieces into `components/` once they are reused or a page becomes hard to read.
4. Document new endpoints in [api.md](api.md) and new environment variables in [configuration.md](configuration.md).
