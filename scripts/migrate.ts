import { requireEnv } from "./load-env";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { createDb } from "../src/db/connect";

/**
 * Applies the SQL migrations in /drizzle to DATABASE_URL.
 * Safe to run repeatedly: already-applied migrations are skipped.
 */
async function main() {
  const url = requireEnv("DATABASE_URL");
  const { db, pool } = createDb(url, { max: 1 });
  console.log(`→ Migrating ${new URL(url).hostname}/${new URL(url).pathname.slice(1)} …`);
  try {
    await migrate(db, { migrationsFolder: "./drizzle" });
    console.log("✔ Database is up to date.");
  } finally {
    await pool.end();
  }
}

main().catch((error) => {
  console.error("✖ Migration failed:", error);
  process.exit(1);
});
