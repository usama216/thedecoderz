import "server-only";
import { attachDatabasePool } from "@vercel/functions";
import { createDb, type Database } from "./connect";

// One pool per server instance; reused across hot reloads in development.
const globalForDb = globalThis as unknown as { __decoderzDb?: ReturnType<typeof createDb> };

function init() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL is not set. See .env.example.");
  }
  const instance = createDb(url);
  // Lets Vercel close idle connections before a function instance is suspended.
  attachDatabasePool(instance.pool);
  return instance;
}

/** Lazily connects on first use, so pages that never touch the DB don't need it. */
export function getDb(): Database {
  globalForDb.__decoderzDb ??= init();
  return globalForDb.__decoderzDb.db;
}

export * as schema from "./schema";
