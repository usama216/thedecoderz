"use server";

import { and, eq, ne } from "drizzle-orm";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { getDb, schema } from "@/db";
import { canEditPost, canManageCategories, canPublish, requireUser } from "@/lib/auth/session";
import { ALLOWED_IMAGE_TYPES, createImageUpload, isUploadConfigured, MAX_IMAGE_BYTES, uploadConfigProblem } from "@/lib/storage/s3";
import { getPostForEdit } from "./admin-queries";
import { POSTS_TAG } from "./queries";
import { cleanFaqs, cleanSources, cleanTakeaways, EXTRA_LIMITS, POST_TYPES, SEO_LIMITS, slugify } from "./shared";

const { posts, categories } = schema;

export type FormState = {
  ok?: boolean;
  message?: string;
  errors?: Partial<Record<string, string>>;
};

const emptyToNull = (v: string) => (v === "" ? null : v);
const optionalUuid = z.union([z.uuid(), z.literal("")]).transform(emptyToNull);
const optionalUrl = z
  .union([z.url({ protocol: /^https?$/, error: "Enter a full https:// link" }), z.literal("")])
  .transform(emptyToNull);

/** The SEO lists arrive as JSON strings from hidden inputs in the editor. */
function jsonList<T extends z.ZodType>(item: T, max: number, clean: (items: z.infer<T>[]) => z.infer<T>[], label: string) {
  return z
    .string()
    .default("[]")
    .transform((raw, ctx) => {
      try {
        const parsed: unknown = JSON.parse(raw || "[]");
        return Array.isArray(parsed) ? parsed : [];
      } catch {
        ctx.addIssue({ code: "custom", message: `Could not read the ${label}` });
        return z.NEVER;
      }
    })
    .pipe(z.array(item).max(max, `Use at most ${max} ${label}`))
    .transform((items) => clean(items));
}

const takeaway = z.string().max(200, "Keep each takeaway under 200 characters");
const faq = z.object({
  q: z.string().max(200, "Keep each question under 200 characters"),
  a: z.string().max(1000, "Keep each answer under 1000 characters"),
});
const source = z.object({ title: z.string().max(200), url: z.string().max(500) });

const postInput = z.object({
  id: optionalUuid,
  type: z.enum(POST_TYPES),
  title: z.string().trim().min(3, "Title is too short").max(160, "Keep the title under 160 characters"),
  slug: z.string().trim().max(100),
  excerpt: z.string().trim().max(SEO_LIMITS.excerpt, `Keep the summary under ${SEO_LIMITS.excerpt} characters`),
  content: z.string().max(200_000),
  coverImageUrl: optionalUrl,
  coverImageAlt: z.string().trim().max(200),
  categoryId: optionalUuid,
  seoTitle: z.string().trim().max(100),
  seoDescription: z.string().trim().max(200),
  focusKeyword: z.string().trim().max(80, "Keep the keyword short").default(""),
  keyTakeaways: jsonList(takeaway, EXTRA_LIMITS.takeaways, cleanTakeaways, "takeaways"),
  faqs: jsonList(faq, EXTRA_LIMITS.faqs, cleanFaqs, "questions"),
  sources: jsonList(source, EXTRA_LIMITS.sources, cleanSources, "sources"),
  intent: z.enum(["draft", "publish", "unpublish"]),
});

function fieldErrors(error: z.ZodError): FormState {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    errors[key] ??= issue.message;
  }
  return { errors, message: "Please fix the highlighted fields." };
}

export async function savePost(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const parsed = postInput.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return fieldErrors(parsed.error);
  const input = parsed.data;

  const existing = input.id ? await getPostForEdit(input.id) : null;
  if (input.id && !existing) return { message: "This post no longer exists." };
  if (existing && !canEditPost(user, existing)) return { message: "You can only edit your own posts." };

  const publishing = input.intent === "publish";
  const keepsPublished = existing?.status === "published" && input.intent !== "unpublish";
  if ((publishing || keepsPublished || input.intent === "unpublish") && !canPublish(user)) {
    return { message: "Only editors and admins can publish or change published posts." };
  }

  // Publishing needs the fields search engines and readers rely on.
  if (publishing) {
    const errors: Record<string, string> = {};
    if (!input.excerpt) errors.excerpt = "Add a short summary before publishing";
    if (input.content.trim().length < 200) errors.content = "The article is too short to publish";
    if (input.coverImageUrl && !input.coverImageAlt) errors.coverImageAlt = "Describe the image for accessibility and SEO";
    if (Object.keys(errors).length) return { errors, message: "A few things are missing before this can go live." };
  }

  // Each source needs a name and a working link; each FAQ a question and an answer.
  const badSource = input.sources.find((src) => !src.title || !/^https?:\/\/\S+\.\S+/.test(src.url));
  if (badSource) return { errors: { sources: "Give every source a name and a full https:// link" }, message: "Please fix the highlighted fields." };
  if (input.faqs.some((f) => !f.q || !f.a)) {
    return { errors: { faqs: "Every question needs an answer (or remove it)" }, message: "Please fix the highlighted fields." };
  }

  const slug = slugify(input.slug || input.title);
  if (!slug) return { errors: { slug: "Use letters or numbers in the URL" } };

  const [clash] = await getDb()
    .select({ id: posts.id })
    .from(posts)
    .where(and(eq(posts.slug, slug), input.id ? ne(posts.id, input.id) : undefined))
    .limit(1);
  if (clash) return { errors: { slug: "Another post already uses this URL" } };

  const status = publishing || keepsPublished ? "published" : "draft";
  const values = {
    type: input.type,
    title: input.title,
    slug,
    excerpt: input.excerpt,
    content: input.content,
    coverImageUrl: input.coverImageUrl,
    coverImageAlt: input.coverImageAlt || null,
    categoryId: input.categoryId,
    seoTitle: input.seoTitle || null,
    seoDescription: input.seoDescription || null,
    focusKeyword: input.focusKeyword || null,
    keyTakeaways: input.keyTakeaways,
    faqs: input.faqs,
    sources: input.sources,
    status,
    publishedAt: status === "published" ? (existing?.publishedAt ?? new Date()) : existing?.publishedAt ?? null,
  } as const;

  let id = input.id;
  if (existing && id) {
    await getDb().update(posts).set(values).where(eq(posts.id, id));
  } else {
    const [created] = await getDb()
      .insert(posts)
      .values({ ...values, authorId: user.id })
      .returning({ id: posts.id });
    id = created.id;
  }

  // Refresh every cached page that lists or shows posts.
  updateTag(POSTS_TAG);

  if (!existing) redirect(`/admin/posts/${id}?created=${status}`);
  return {
    ok: true,
    message:
      input.intent === "unpublish" ? "Moved back to drafts." : status === "published" ? "Saved — the live page is updated." : "Draft saved.",
  };
}

export async function deletePost(id: string) {
  const user = await requireUser();
  const existing = await getPostForEdit(id);
  if (existing && canEditPost(user, existing) && (existing.status === "draft" || canPublish(user))) {
    await getDb().delete(posts).where(eq(posts.id, id));
    updateTag(POSTS_TAG);
  }
  redirect("/admin/posts");
}

// ---- Categories ------------------------------------------------------------

const categoryInput = z.object({
  id: optionalUuid,
  name: z.string().trim().min(2, "Name is too short").max(60),
  description: z.string().trim().max(300, "Keep it under 300 characters"),
});

/** Creates a topic, or renames / re-describes one. The URL (slug) never changes once created. */
export async function saveCategory(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  if (!canManageCategories(user)) return { message: "Only editors and admins can manage topics." };

  const parsed = categoryInput.safeParse({ id: "", description: "", ...Object.fromEntries(formData) });
  if (!parsed.success) return fieldErrors(parsed.error);
  const { id, name, description } = parsed.data;

  if (id) {
    await getDb().update(categories).set({ name, description: description || null }).where(eq(categories.id, id));
    updateTag(POSTS_TAG);
    return { ok: true, message: `Saved “${name}”.` };
  }

  const slug = slugify(name);
  if (!slug) return { errors: { name: "Use letters or numbers in the name" } };
  const [clash] = await getDb().select({ id: categories.id }).from(categories).where(eq(categories.slug, slug)).limit(1);
  if (clash) return { errors: { name: "This topic already exists" } };

  await getDb().insert(categories).values({ name, slug, description: description || null });
  updateTag(POSTS_TAG);
  return { ok: true, message: `Added “${name}”.` };
}

export async function deleteCategory(id: string) {
  const user = await requireUser();
  if (canManageCategories(user) && z.uuid().safeParse(id).success) {
    await getDb().delete(categories).where(eq(categories.id, id));
    updateTag(POSTS_TAG);
  }
}

// ---- Image uploads ---------------------------------------------------------

export async function requestImageUpload(file: { name: string; type: string; size: number }) {
  await requireUser();
  if (!isUploadConfigured()) return { error: "Image uploads are not set up yet. Paste an image link instead." };
  if (!(ALLOWED_IMAGE_TYPES as readonly string[]).includes(file.type)) {
    return { error: "Use a JPG, PNG, WebP, AVIF or GIF image." };
  }
  if (file.size > MAX_IMAGE_BYTES) return { error: "Images must be 5 MB or smaller." };
  const problem = uploadConfigProblem();
  if (problem) return { error: `Upload settings need fixing in Vercel: ${problem}` };

  try {
    return await createImageUpload(file.name, file.type);
  } catch (error) {
    console.error("Image upload URL failed", error);
    const reason = error instanceof Error ? error.message : String(error);
    return { error: `Could not start the upload: ${reason}` };
  }
}
