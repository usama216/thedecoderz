"use client";

import { useActionState } from "react";
import { deleteCategory, saveCategory, type FormState } from "@/lib/posts/actions";
import { Field, inputClass, Notice, primaryButtonClass } from "./ui";

type CategoryValues = { id: string; name: string; description: string | null };

/** Add a topic (no `category`) or edit one. */
export function CategoryForm({ category }: { category?: CategoryValues }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveCategory, {});
  const key = category?.id ?? "new";
  return (
    <form action={action} className="space-y-4">
      {state.message && <Notice tone={state.ok ? "success" : "error"}>{state.message}</Notice>}
      {category && <input type="hidden" name="id" value={category.id} />}
      <Field label="Name" htmlFor={`name-${key}`} error={state.errors?.name}>
        <input
          id={`name-${key}`}
          name="name"
          required
          defaultValue={category?.name}
          className={inputClass}
          placeholder="Science"
        />
      </Field>
      <Field
        label="Description"
        htmlFor={`description-${key}`}
        error={state.errors?.description}
        hint="One sentence. Shown on the topic page and in Google — under 160 characters works best."
      >
        <textarea
          id={`description-${key}`}
          name="description"
          rows={3}
          defaultValue={category?.description ?? ""}
          className={inputClass}
          placeholder="Discoveries, space and the natural world, explained simply."
        />
      </Field>
      <button disabled={pending} className={`${primaryButtonClass} w-full justify-center`}>
        {pending ? "Saving…" : category ? "Save changes" : "Add topic"}
      </button>
    </form>
  );
}

export function DeleteCategoryButton({ id, name }: { id: string; name: string }) {
  return (
    <form
      action={deleteCategory.bind(null, id)}
      onSubmit={(e) => {
        if (!confirm(`Delete “${name}”? Its posts stay, but without a topic.`)) e.preventDefault();
      }}
    >
      <button type="submit" className="text-sm font-semibold text-muted hover:text-accent">
        Delete
      </button>
    </form>
  );
}
