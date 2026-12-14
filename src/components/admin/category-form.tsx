"use client";

import { useActionState } from "react";
import { createCategory, deleteCategory, type FormState } from "@/lib/posts/actions";
import { Field, inputClass, Notice } from "./ui";

export function CategoryForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(createCategory, {});
  return (
    <form action={action} className="mt-5 space-y-4">
      {state.message && <Notice tone={state.ok ? "success" : "error"}>{state.message}</Notice>}
      <Field label="Name" htmlFor="name" error={state.errors?.name}>
        <input id="name" name="name" required className={inputClass} placeholder="Economy" />
      </Field>
      <Field label="Description" htmlFor="description" hint="Optional.">
        <textarea id="description" name="description" rows={3} className={inputClass} />
      </Field>
      <button disabled={pending} className="w-full rounded-full bg-accent px-5 py-2.5 font-bold text-ink hover:bg-accent-hover disabled:opacity-60">
        {pending ? "Adding…" : "Add category"}
      </button>
    </form>
  );
}

export function DeleteCategoryButton({ id, name }: { id: string; name: string }) {
  return (
    <form
      action={deleteCategory.bind(null, id)}
      onSubmit={(e) => {
        if (!confirm(`Delete “${name}”? Posts in it will have no category.`)) e.preventDefault();
      }}
    >
      <button type="submit" className="text-sm font-semibold text-muted hover:text-accent">
        Delete
      </button>
    </form>
  );
}
