import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { and, eq, gt, ne } from "drizzle-orm";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { getDb, schema } from "@/db";

/**
 * Database sessions: the browser holds a random token in an httpOnly cookie,
 * the database holds only its SHA-256 hash. Logging out deletes the row.
 */

const COOKIE_NAME = "dz_session";
const SESSION_DAYS = 30;

const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  role: schema.UserRole;
};

export async function createSession(userId: string) {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  await getDb().insert(schema.sessions).values({ id: hashToken(token), userId, expiresAt });

  (await cookies()).set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
}

export async function deleteSession() {
  const jar = await cookies();
  const token = jar.get(COOKIE_NAME)?.value;
  if (token) {
    await getDb().delete(schema.sessions).where(eq(schema.sessions.id, hashToken(token)));
  }
  jar.delete(COOKIE_NAME);
}

/** Signs the user out everywhere except this browser (after a password change). */
export async function deleteOtherSessions(userId: string) {
  const token = (await cookies()).get(COOKIE_NAME)?.value;
  const { sessions } = schema;
  await getDb()
    .delete(sessions)
    .where(and(eq(sessions.userId, userId), token ? ne(sessions.id, hashToken(token)) : undefined));
}

/** The logged-in user, or null. Cached per request. */
export const getCurrentUser = cache(async (): Promise<SessionUser | null> => {
  const token = (await cookies()).get(COOKIE_NAME)?.value;
  if (!token) return null;

  const { sessions, users } = schema;
  const [row] = await getDb()
    .select({ id: users.id, name: users.name, email: users.email, role: users.role })
    .from(sessions)
    .innerJoin(users, eq(users.id, sessions.userId))
    .where(and(eq(sessions.id, hashToken(token)), gt(sessions.expiresAt, new Date())))
    .limit(1);

  return row ?? null;
});

/** Use at the top of every admin page and server action. */
export async function requireUser(): Promise<SessionUser> {
  const user = await getCurrentUser();
  if (!user) redirect("/admin/login");
  return user;
}

// ---- Permissions -----------------------------------------------------------
// admin: everything, incl. the team. editor: all content. author: own posts only, cannot publish.

export const canPublish = (user: SessionUser) => user.role !== "author";

export const canEditPost = (user: SessionUser, post: { authorId: string | null }) =>
  user.role !== "author" || post.authorId === user.id;

export const canManageCategories = (user: SessionUser) => user.role !== "author";

export const canManageTeam = (user: SessionUser) => user.role === "admin";
