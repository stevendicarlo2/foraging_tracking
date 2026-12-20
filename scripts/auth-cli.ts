// Config entry point for the Better Auth CLI (`npm run auth:migrate`). The app uses lib/auth/server.ts.
import { createClient } from "@libsql/client/web";
import { createAuth } from "../lib/auth/config";

export const auth = createAuth(
  createClient({
    url: process.env.TURSO_DATABASE_URL!,
    authToken: process.env.TURSO_AUTH_TOKEN!,
  }),
);
