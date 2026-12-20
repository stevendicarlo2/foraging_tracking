import type { Client } from "@libsql/client";
import { LibsqlDialect } from "@libsql/kysely-libsql";
import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";

// Shared by the app (lib/auth/server.ts) and the schema CLI (scripts/auth-cli.ts).
// Must not import "server-only", which the Better Auth CLI cannot load.
export function createAuth(client: Client) {
  return betterAuth({
    database: {
      dialect: new LibsqlDialect({ client }),
      type: "sqlite",
    },
    socialProviders: {
      google: {
        clientId: process.env.GOOGLE_CLIENT_ID!,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      },
    },
    session: {
      cookieCache: { enabled: true, maxAge: 5 * 60 },
    },
    plugins: [nextCookies()],
  });
}
