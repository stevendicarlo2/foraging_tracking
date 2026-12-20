// Applies db/migrations/*.sql files that haven't run yet, in filename order.
// Usage: npm run db:migrate (reads TURSO_* from .env.local).
import { createClient } from "@libsql/client";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const url = process.env.TURSO_DATABASE_URL;
const authToken = process.env.TURSO_AUTH_TOKEN;
if (!url || !authToken) throw new Error("TURSO_DATABASE_URL and TURSO_AUTH_TOKEN are required");

const migrationsDir = path.join(import.meta.dirname, "..", "db", "migrations");
const db = createClient({ url, authToken });

try {
  await db.execute(
    "create table if not exists _migrations (name text primary key, applied_at integer not null)",
  );
  const applied = new Set(
    (await db.execute("select name from _migrations")).rows.map((row) => String(row.name)),
  );
  const pending = (await readdir(migrationsDir))
    .filter((file) => file.endsWith(".sql") && !applied.has(file))
    .sort();

  for (const file of pending) {
    const sql = await readFile(path.join(migrationsDir, file), "utf8");
    const statements = sql
      .split(";")
      .map((statement) => statement.trim())
      .filter(Boolean)
      .map((statement) => ({ sql: statement, args: [] }));
    await db.batch(
      [...statements, { sql: "insert into _migrations (name, applied_at) values (?, ?)", args: [file, Date.now()] }],
      "write",
    );
    console.log(`Applied ${file}`);
  }

  console.log(pending.length ? "Migrations complete" : "No pending migrations");
} finally {
  db.close();
}
