"use client";

import { useActionState } from "react";
import type { FormState } from "@/lib/posts/actions";
import {
  addTeamMember,
  changeMemberRole,
  changePassword,
  removeTeamMember,
  resetMemberPassword,
  updateProfile,
} from "@/lib/auth/team-actions";
import { roleDescriptions } from "@/lib/auth/roles";
import { Field, inputClass, Notice, primaryButtonClass } from "./ui";


export function AddMemberForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(addTeamMember, {});
  return (
    <form action={action} className="space-y-4">
      {state.message && <Notice tone={state.ok ? "success" : "error"}>{state.message}</Notice>}
      <Field label="Name" htmlFor="m-name" error={state.errors?.name}>
        <input id="m-name" name="name" required className={inputClass} />
      </Field>
      <Field label="Email" htmlFor="m-email" error={state.errors?.email}>
        <input id="m-email" name="email" type="email" required autoComplete="off" className={inputClass} />
      </Field>
      <Field label="Role" htmlFor="m-role" error={state.errors?.role} hint="What each role can do is listed under Roles.">
        <select id="m-role" name="role" defaultValue="author" className={inputClass}>
          {Object.keys(roleDescriptions).map((value) => (
            <option key={value} value={value}>
              {value[0].toUpperCase() + value.slice(1)}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Temporary password" htmlFor="m-password" error={state.errors?.password} hint="At least 12 characters. They can change it later.">
        <input id="m-password" name="password" type="text" required minLength={12} autoComplete="new-password" className={inputClass} />
      </Field>
      <button disabled={pending} className={`${primaryButtonClass} w-full justify-center`}>
        {pending ? "Adding…" : "Add member"}
      </button>
    </form>
  );
}

export function RoleSelect({ id, role }: { id: string; role: string }) {
  return (
    <form action={changeMemberRole.bind(null, id)} className="flex items-center gap-2">
      <label htmlFor={`role-${id}`} className="sr-only">
        Role
      </label>
      <select
        id={`role-${id}`}
        name="role"
        defaultValue={role}
        onChange={(e) => e.currentTarget.form?.requestSubmit()}
        className="rounded-lg bg-ink px-3 py-1.5 text-sm font-semibold ring-1 ring-line ring-inset focus:ring-accent focus:outline-none"
      >
        <option value="admin">Admin</option>
        <option value="editor">Editor</option>
        <option value="author">Author</option>
      </select>
    </form>
  );
}

export function ResetPasswordForm({ id }: { id: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(resetMemberPassword, {});
  return (
    <form action={action} className="space-y-3">
      {state.message && <Notice tone={state.ok ? "success" : "error"}>{state.message}</Notice>}
      <input type="hidden" name="id" value={id} />
      <Field label="New password" htmlFor={`reset-${id}`} error={state.errors?.password}>
        <input id={`reset-${id}`} name="password" type="text" required minLength={12} autoComplete="new-password" className={inputClass} />
      </Field>
      <button disabled={pending} className={primaryButtonClass}>
        {pending ? "Saving…" : "Reset password"}
      </button>
    </form>
  );
}

export function RemoveMemberButton({ id, name }: { id: string; name: string }) {
  return (
    <form
      action={removeTeamMember.bind(null, id)}
      onSubmit={(e) => {
        if (!confirm(`Remove ${name} from the team? Their posts stay on the site.`)) e.preventDefault();
      }}
    >
      <button type="submit" className="text-sm font-semibold text-muted hover:text-accent">
        Remove
      </button>
    </form>
  );
}

export function ProfileForm({ name, bio }: { name: string; bio: string | null }) {
  const [state, action, pending] = useActionState<FormState, FormData>(updateProfile, {});
  return (
    <form action={action} className="space-y-4">
      {state.message && <Notice tone={state.ok ? "success" : "error"}>{state.message}</Notice>}
      <Field label="Name" htmlFor="p-name" error={state.errors?.name} hint="Shown as the author on your posts.">
        <input id="p-name" name="name" required defaultValue={name} className={inputClass} />
      </Field>
      <Field label="Short bio" htmlFor="p-bio" error={state.errors?.bio} hint="Optional. A line or two about you.">
        <textarea id="p-bio" name="bio" rows={3} defaultValue={bio ?? ""} className={inputClass} />
      </Field>
      <button disabled={pending} className={primaryButtonClass}>
        {pending ? "Saving…" : "Save profile"}
      </button>
    </form>
  );
}

export function PasswordForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(changePassword, {});
  return (
    <form action={action} className="space-y-4">
      {state.message && <Notice tone={state.ok ? "success" : "error"}>{state.message}</Notice>}
      <Field label="Current password" htmlFor="pw-current" error={state.errors?.current}>
        <input id="pw-current" name="current" type="password" required autoComplete="current-password" className={inputClass} />
      </Field>
      <Field label="New password" htmlFor="pw-next" error={state.errors?.next} hint="At least 12 characters.">
        <input id="pw-next" name="next" type="password" required minLength={12} autoComplete="new-password" className={inputClass} />
      </Field>
      <Field label="Repeat new password" htmlFor="pw-confirm" error={state.errors?.confirm}>
        <input id="pw-confirm" name="confirm" type="password" required autoComplete="new-password" className={inputClass} />
      </Field>
      <button disabled={pending} className={primaryButtonClass}>
        {pending ? "Saving…" : "Change password"}
      </button>
    </form>
  );
}
