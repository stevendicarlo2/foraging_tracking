import { checkDatabaseHealth } from "@/lib/health/database";

export const dynamic = "force-dynamic";

export async function GET() {
  const outcome = await checkDatabaseHealth();

  return Response.json(
    { database: outcome },
    { status: outcome === "connected" ? 200 : 503 },
  );
}
