import "server-only";
import { metric } from "@vercel/functions";
import { getDatabaseClient } from "@/lib/db/client";

export type DatabaseHealthOutcome = "connected" | "unavailable";

export async function checkDatabaseHealth(): Promise<DatabaseHealthOutcome> {
  const startedAt = performance.now();
  let outcome: DatabaseHealthOutcome = "unavailable";

  try {
    const db = getDatabaseClient();
    try {
      await db.execute("SELECT 1");
      outcome = "connected";
    } finally {
      db.close();
    }
  } catch {
    console.error("Turso readiness check failed");
  } finally {
    metric("turso.health_check", 1, { outcome });
    metric("turso.health_check.duration_ms", performance.now() - startedAt, { outcome });
  }

  return outcome;
}
