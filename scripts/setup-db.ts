import { randomBytes } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { Client } from "pg";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { requireEnv } from "./load-env";
import { createDb, sslConfig } from "../src/db/connect";

/**
 * One-time setup on the shared RDS instance (khidmat-db):
 *   1. creates the login user `decoderz_app` with a generated password
 *   2. creates the database `thedecoderz`, reachable only by that user (and the master)
 *   3. creates the tables (migrations)
 *   4. writes DATABASE_URL into .env.local and removes the master password from it
 *
 * Needs in .env.local: RDS_HOST, RDS_MASTER_USER, RDS_MASTER_PASSWORD.
 * Touches nothing in khidmathomecare's database.
 */

const APP_USER = "decoderz_app";
const APP_DB = "thedecoderz";

async function connectAs(database: string) {
  const host = requireEnv("RDS_HOST").trim();
  const client = new Client({
    host,
    port: Number(process.env.RDS_PORT || 5432),
    user: requireEnv("RDS_MASTER_USER").trim(),
    password: requireEnv("RDS_MASTER_PASSWORD"),
    database,
    ssl: sslConfig(host),
    connectionTimeoutMillis: 15_000,
  });
  await client.connect();
  return client;
}

function updateEnvFile(databaseUrl: string) {
  const file = ".env.local";
  const lines = readFileSync(file, "utf8").split(/\r?\n/);
  const kept = lines
    .filter((line) => !/^\s*RDS_MASTER_PASSWORD\s*=/.test(line))
    .map((line) => (/^\s*DATABASE_URL\s*=/.test(line) ? `# (old) ${line}` : line));
  kept.push(`DATABASE_URL=${databaseUrl}`);
  writeFileSync(file, kept.join("\n").replace(/\n{3,}/g, "\n\n"));
}

async function main() {
  const host = requireEnv("RDS_HOST").trim();
  const port = Number(process.env.RDS_PORT || 5432);

  console.log(`→ Connecting to ${host} …`);
  const master = await connectAs("postgres");
  const password = randomBytes(24).toString("hex");

  try {
    const role = await master.query("SELECT 1 FROM pg_roles WHERE rolname = $1", [APP_USER]);
    if (role.rowCount) {
      await master.query(`ALTER ROLE ${APP_USER} WITH LOGIN PASSWORD ${master.escapeLiteral(password)}`);
      console.log(`✔ User ${APP_USER} already existed — set a new password.`);
    } else {
      await master.query(`CREATE ROLE ${APP_USER} WITH LOGIN PASSWORD ${master.escapeLiteral(password)}`);
      console.log(`✔ Created user ${APP_USER}.`);
    }

    const db = await master.query("SELECT 1 FROM pg_database WHERE datname = $1", [APP_DB]);
    if (db.rowCount) {
      console.log(`✔ Database ${APP_DB} already existed.`);
    } else {
      await master.query(`CREATE DATABASE ${APP_DB}`);
      console.log(`✔ Created database ${APP_DB}.`);
    }
    await master.query(`REVOKE ALL ON DATABASE ${APP_DB} FROM PUBLIC`);
    await master.query(`GRANT CONNECT, CREATE ON DATABASE ${APP_DB} TO ${APP_USER}`);
  } finally {
    await master.end();
  }

  const inside = await connectAs(APP_DB);
  try {
    await inside.query(`GRANT ALL ON SCHEMA public TO ${APP_USER}`);
  } finally {
    await inside.end();
  }

  const databaseUrl = `postgresql://${APP_USER}:${password}@${host}:${port}/${APP_DB}`;

  console.log("→ Creating tables …");
  const { db, pool } = createDb(databaseUrl, { max: 1 });
  try {
    await migrate(db, { migrationsFolder: "./drizzle" });
  } finally {
    await pool.end();
  }
  console.log("✔ Tables ready.");

  updateEnvFile(databaseUrl);
  console.log("✔ .env.local updated (master password removed from it).\n");
  console.log("Copy this into Vercel → Settings → Environment Variables as DATABASE_URL:\n");
  console.log(databaseUrl + "\n");
}

main().catch((error) => {
  console.error("✖ Setup failed:", error.message ?? error);
  if (String(error.message).includes("timeout") || error.code === "ETIMEDOUT") {
    console.error("  → Your IP is probably not allowed in the RDS security group (step 3).");
  }
  if (error.code === "28P01") console.error("  → Wrong master username or password.");
  process.exit(1);
});
