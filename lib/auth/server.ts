import "server-only";
import { getDatabaseClient } from "@/lib/db/client";
import { createAuth } from "./config";

let auth: ReturnType<typeof createAuth> | undefined;

// Created on first use so builds and pages that don't touch auth work without configuration.
export function getAuth() {
  auth ??= createAuth(getDatabaseClient());
  return auth;
}

export function handleAuthRequest(request: Request) {
  return getAuth().handler(request);
}
