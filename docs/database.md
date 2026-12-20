# Database

The app stores data in a Turso (libSQL/SQLite) database. Connection settings are in [configuration.md](configuration.md), and only [`lib/db/client.ts`](../lib/db/client.ts) creates clients for the app.

## Migrations

App tables are defined by SQL files in [`db/migrations/`](../db/migrations), named with an increasing number prefix such as `0002_add_locations.sql`.

- `npm run db:migrate` applies files that haven't run yet, in filename order, and records each in the `_migrations` table. It reads `.env.local` and needs a Turso token with write access.
- Each file runs as one batch, so it applies fully or not at all.
- Never edit a migration that has already been applied. Add a new file instead.
- Run `npm run auth:migrate` first on a new database, because app tables reference the auth `user` table. See [auth.md](auth.md#database-tables).

## Tables

| Table | Contents |
|---|---|
| `user`, `session`, `account`, `verification` | Managed by Better Auth ([auth.md](auth.md#database-tables)) |
| `foraged_item` | One row per [find](finds.md): owner (`user_id`), name, genus, notes, and timestamps in epoch milliseconds |
| `foraged_item_species` | Ordered species names for an item |
| `foraged_item_month` | Months (1–12) when an item can be foraged |
| `_migrations` | Applied migration filenames |

Deleting a user deletes their items, and deleting an item deletes its species and months.
