import { requireEnv } from "./load-env";
import { eq } from "drizzle-orm";
import { createDb } from "../src/db/connect";
import { users } from "../src/db/schema";
import { hashPassword, MIN_PASSWORD_LENGTH } from "../src/lib/auth/password";

/**
 * Creates an admin user, or resets the password + role of an existing one.
 *
 *   ADMIN_EMAIL=you@example.com ADMIN_NAME="Your Name" ADMIN_PASSWORD='...' npm run admin:create
 *
 * (The variables can also live in .env.local — remove ADMIN_PASSWORD from it afterwards.)
 */
async function main() {
  const url = requireEnv("DATABASE_URL");
  const email = requireEnv("ADMIN_EMAIL").trim().toLowerCase();
  const name = process.env.ADMIN_NAME?.trim() || email.split("@")[0];
  const password = requireEnv("ADMIN_PASSWORD");

  if (password.length < MIN_PASSWORD_LENGTH) {
    console.error(`✖ ADMIN_PASSWORD must be at least ${MIN_PASSWORD_LENGTH} characters.`);
    process.exit(1);
  }

  const { db, pool } = createDb(url, { max: 1 });
  try {
    const passwordHash = await hashPassword(password);
    const [existing] = await db.select({ id: users.id }).from(users).where(eq(users.email, email));
    if (existing) {
      await db.update(users).set({ passwordHash, role: "admin", name }).where(eq(users.id, existing.id));
      console.log(`✔ Updated ${email}: password reset, role = admin.`);
    } else {
      await db.insert(users).values({ email, name, passwordHash, role: "admin" });
      console.log(`✔ Created admin ${email}.`);
    }
  } finally {
    await pool.end();
  }
}

main().catch((error) => {
  console.error("✖ Could not create the admin:", error);
  process.exit(1);
});
