import { metric } from "@vercel/functions";
import { getTursoClient } from "../../../lib/turso";

export const dynamic = "force-dynamic";

export async function GET() {
  const startedAt = performance.now();
  let outcome = "unavailable";

  try {
    const db = getTursoClient();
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

  return Response.json(
    { database: outcome },
    { status: outcome === "connected" ? 200 : 503 },
  );
}
