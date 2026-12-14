import { existsSync } from "node:fs";

/** CLI scripts: read .env.local (then .env) like Next.js does. Existing env vars win. */
for (const file of [".env.local", ".env"]) {
  if (existsSync(file)) process.loadEnvFile(file);
}

export function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    console.error(`✖ ${name} is not set. Add it to .env.local or pass it on the command line.`);
    process.exit(1);
  }
  return value;
}
