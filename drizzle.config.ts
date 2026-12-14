import { defineConfig } from "drizzle-kit";

// Used only by `npm run db:generate` (creates SQL migrations from the schema;
// it does not connect to a database). Migrations are applied by scripts/migrate.ts.
export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  strict: true,
});
