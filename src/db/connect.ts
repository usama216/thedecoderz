import { readFileSync } from "node:fs";
import { join } from "node:path";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool, type PoolConfig } from "pg";
import * as schema from "./schema";

/**
 * Creates the Postgres pool + Drizzle client. Shared by the app (src/db/index.ts)
 * and the CLI scripts (scripts/*.ts), so it must not import "server-only".
 */

const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "::1"]);

export function sslConfig(host: string): PoolConfig["ssl"] {
  if (LOCAL_HOSTS.has(host)) return false;
  if (host.endsWith(".rds.amazonaws.com")) {
    // AWS RDS certificates are signed by Amazon's own CA, which is not in
    // Node's default trust store — verify against the official bundle.
    const ca = readFileSync(join(process.cwd(), "certs/rds-global-bundle.pem"), "utf8");
    return { ca, rejectUnauthorized: true };
  }
  return { rejectUnauthorized: true };
}

export function createDb(databaseUrl: string, options: { max?: number } = {}) {
  const url = new URL(databaseUrl);
  // `sslmode` in the URL would override the ssl settings below, so drop it.
  url.searchParams.delete("sslmode");

  const pool = new Pool({
    connectionString: url.toString(),
    ssl: sslConfig(url.hostname),
    // Small pool: on Vercel each function instance holds its own.
    max: options.max ?? 3,
    idleTimeoutMillis: 5_000,
    connectionTimeoutMillis: 10_000,
  });

  return { pool, db: drizzle({ client: pool, schema }) };
}

export type Database = ReturnType<typeof createDb>["db"];
