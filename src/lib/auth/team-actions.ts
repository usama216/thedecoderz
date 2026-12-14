"use server";

import { and, count, eq, ne } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getDb, schema } from "@/db";
import type { FormState } from "@/lib/posts/actions";
import { hashPassword, MIN_PASSWORD_LENGTH, verifyPassword } from "./password";
import { canManageTeam, deleteOtherSessions, requireUser } from "./session";

const { users, sessions } = schema;

const password = z
  .string()
  .min(MIN_PASSWORD_LENGTH, `Use at least ${MIN_PASSWORD_LENGTH} characters`)
  .max(200, "That password is too long");
const role = z.enum(["admin", "editor", "author"]);

function fieldErrors(error: z.ZodError): FormState {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) errors[String(issue.path[0] ?? "form")] ??= issue.message;
  return { errors, message: "Please fix the highlighted fields." };
}

async function adminCount() {
  const [row] = await getDb().select({ n: count() }).from(users).where(eq(users.role, "admin"));
  return Number(row.n);
}

// ---- Team (admins only) ----------------------------------------------------

const memberInput = z.object({
  name: z.string().trim().min(2, "Name is too short").max(80),
  email: z.email("Enter a valid email").trim().toLowerCase(),
  role,
  password,
});

export async function addTeamMember(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  if (!canManageTeam(user)) return { message: "Only admins can manage the team." };

  const parsed = memberInput.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return fieldErrors(parsed.error);
  const input = parsed.data;

  const [clash] = await getDb().select({ id: users.id }).from(users).where(eq(users.email, input.email)).limit(1);
  if (clash) return { errors: { email: "Someone on the team already uses this email" } };

  await getDb().insert(users).values({
    name: input.name,
    email: input.email,
    role: input.role,
    passwordHash: await hashPassword(input.password),
  });
  revalidatePath("/admin/team");
  return { ok: true, message: `Added ${input.name}. Share the password with them privately — they can change it under My account.` };
}

export async function changeMemberRole(id: string, formData: FormData) {
  const user = await requireUser();
  const newRole = role.safeParse(formData.get("role"));
  if (!canManageTeam(user) || !z.uuid().safeParse(id).success || !newRole.success || id === user.id) return;

  const [member] = await getDb().select({ role: users.role }).from(users).where(eq(users.id, id)).limit(1);
  if (!member) return;
  if (member.role === "admin" && newRole.data !== "admin" && (await adminCount()) <= 1) return;

  await getDb().update(users).set({ role: newRole.data }).where(eq(users.id, id));
  revalidatePath("/admin/team");
}

export async function resetMemberPassword(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  if (!canManageTeam(user)) return { message: "Only admins can manage the team." };

  const parsed = z.object({ id: z.uuid(), password }).safeParse(Object.fromEntries(formData));
  if (!parsed.success) return fieldErrors(parsed.error);
  if (parsed.data.id === user.id) return { message: "Change your own password under My account." };

  await getDb()
    .update(users)
    .set({ passwordHash: await hashPassword(parsed.data.password) })
    .where(eq(users.id, parsed.data.id));
  // Signs them out everywhere so the old password stops working at once.
  await getDb().delete(sessions).where(eq(sessions.userId, parsed.data.id));
  return { ok: true, message: "Password reset. Share the new one with them privately." };
}

export async function removeTeamMember(id: string) {
  const user = await requireUser();
  if (!canManageTeam(user) || !z.uuid().safeParse(id).success || id === user.id) return;
  // Their posts stay on the site (author is cleared); sessions are removed with the user.
  await getDb().delete(users).where(and(eq(users.id, id), ne(users.id, user.id)));
  revalidatePath("/admin/team");
}

// ---- My account (everyone) -------------------------------------------------

const profileInput = z.object({
  name: z.string().trim().min(2, "Name is too short").max(80),
  bio: z.string().trim().max(400, "Keep the bio under 400 characters"),
});

export async function updateProfile(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const parsed = profileInput.safeParse({ bio: "", ...Object.fromEntries(formData) });
  if (!parsed.success) return fieldErrors(parsed.error);

  await getDb()
    .update(users)
    .set({ name: parsed.data.name, bio: parsed.data.bio || null })
    .where(eq(users.id, user.id));
  revalidatePath("/admin", "layout");
  return { ok: true, message: "Profile saved." };
}

const passwordInput = z
  .object({ current: z.string().min(1, "Enter your current password"), next: password, confirm: z.string() })
  .refine((v) => v.next === v.confirm, { path: ["confirm"], message: "The two passwords do not match" });

export async function changePassword(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const parsed = passwordInput.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return fieldErrors(parsed.error);

  const [row] = await getDb().select({ hash: users.passwordHash }).from(users).where(eq(users.id, user.id)).limit(1);
  if (!row || !(await verifyPassword(parsed.data.current, row.hash))) {
    return { errors: { current: "That is not your current password" } };
  }

  await getDb()
    .update(users)
    .set({ passwordHash: await hashPassword(parsed.data.next) })
    .where(eq(users.id, user.id));
  await deleteOtherSessions(user.id);
  return { ok: true, message: "Password changed. Other devices have been signed out." };
}
