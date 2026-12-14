"use client";

import Link from "next/link";
import { useActionState, useMemo, useRef, useState, useTransition, type FormEvent } from "react";
import { Markdown } from "@/components/posts/markdown";
import { deletePost, savePost, type FormState } from "@/lib/posts/actions";
import {
  ARTICLE_TEMPLATES,
  cleanFaqs,
  cleanSources,
  cleanTakeaways,
  POST_TYPES,
  postPath,
  postTypeLabels,
  readingMinutes,
  SEO_LIMITS,
  slugify,
  type Faq,
  type PostTypeValue,
  type Source,
} from "@/lib/posts/shared";
import { seoChecks } from "./seo-score";
import { FaqEditor, SeoScore, SourcesEditor, TakeawaysEditor } from "./seo-sections";
import { Field, inputClass, Notice, StatusBadge } from "./ui";
import { uploadImage } from "./upload-image";

export type PostFormValues = {
  id: string;
  type: PostTypeValue;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImageUrl: string;
  coverImageAlt: string;
  categoryId: string;
  seoTitle: string;
  seoDescription: string;
  focusKeyword: string;
  keyTakeaways: string[];
  faqs: Faq[];
  sources: Source[];
};

type Tool = { label: string; title: string; before: string; after: string; placeholder: string; line?: boolean };

const TOOLS: Tool[] = [
  { label: "H2", title: "Heading", before: "## ", after: "", placeholder: "Heading", line: true },
  { label: "H3", title: "Subheading", before: "### ", after: "", placeholder: "Subheading", line: true },
  { label: "B", title: "Bold", before: "**", after: "**", placeholder: "bold text" },
  { label: "I", title: "Italic", before: "_", after: "_", placeholder: "italic text" },
  { label: "Link", title: "Link", before: "[", after: "](https://)", placeholder: "link text" },
  { label: "• List", title: "Bulleted list", before: "- ", after: "", placeholder: "List item", line: true },
  { label: "1. List", title: "Numbered list", before: "1. ", after: "", placeholder: "List item", line: true },
  { label: "Quote", title: "Quote", before: "> ", after: "", placeholder: "Quote", line: true },
];

type Props = {
  initial: PostFormValues;
  status: "draft" | "published" | null;
  categories: { id: string; name: string }[];
  canPublish: boolean;
  uploadEnabled: boolean;
  justCreated?: "draft" | "published";
};

export function PostForm({ initial, status, categories, canPublish, uploadEnabled, justCreated }: Props) {
  const [values, setValues] = useState(initial);
  const [slugTouched, setSlugTouched] = useState(Boolean(initial.slug));
  const [tab, setTab] = useState<"write" | "preview">("write");
  const [uploading, setUploading] = useState<"cover" | "content" | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [state, formAction, saving] = useActionState<FormState, FormData>(savePost, {});
  const [, startTransition] = useTransition();
  const contentRef = useRef<HTMLTextAreaElement>(null);
  const coverInput = useRef<HTMLInputElement>(null);
  const contentImageInput = useRef<HTMLInputElement>(null);

  const isNew = !initial.id;
  const published = status === "published";
  const errors = state.errors ?? {};
  const set = <K extends keyof PostFormValues>(key: K, value: PostFormValues[K]) =>
    setValues((v) => ({ ...v, [key]: value }));

  function onTitleChange(title: string) {
    setValues((v) => ({ ...v, title, slug: slugTouched ? v.slug : slugify(title) }));
  }

  // Submit manually so React doesn't reset the form after the action runs.
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const data = new FormData(event.currentTarget, submitter);
    startTransition(() => formAction(data));
  }

  // ---- Markdown toolbar ----
  function insert(before: string, after = "", placeholder = "") {
    const el = contentRef.current;
    if (!el) return;
    const { selectionStart: start, selectionEnd: end, value } = el;
    const selected = value.slice(start, end) || placeholder;
    const next = value.slice(0, start) + before + selected + after + value.slice(end);
    set("content", next);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + before.length, start + before.length + selected.length);
    });
  }
  const linePrefix = (prefix: string, placeholder: string) => {
    const el = contentRef.current;
    const atLineStart = !el || el.selectionStart === 0 || el.value[el.selectionStart - 1] === "\n";
    insert(`${atLineStart ? "" : "\n"}${prefix}`, "", placeholder);
  };

  async function handleUpload(file: File | undefined, target: "cover" | "content") {
    if (!file) return;
    setUploadError(null);
    setUploading(target);
    try {
      const url = await uploadImage(file);
      if (target === "cover") set("coverImageUrl", url);
      else insert(`\n![`, `](${url})\n`, "Describe the image");
    } catch (error) {
      setUploadError(error instanceof Error ? error.message : "Upload failed.");
    } finally {
      setUploading(null);
    }
  }

  function insertTemplate() {
    const outline = ARTICLE_TEMPLATES[values.type];
    if (!values.content.trim()) return set("content", outline);
    if (confirm("Add the outline at the end of the article?")) set("content", `${values.content.trimEnd()}\n\n${outline}`);
  }

  const checks = useMemo(() => seoChecks(values), [values]);

  function applyTool(tool: Tool) {
    if (tool.line) linePrefix(tool.before, tool.placeholder);
    else insert(tool.before, tool.after, tool.placeholder);
  }

  const previewTitle = values.seoTitle || values.title || "Post title";
  const previewDescription = values.seoDescription || values.excerpt || "The summary appears here in search results.";

  return (
    <>
      <form onSubmit={onSubmit} className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_340px]">
        <input type="hidden" name="id" value={values.id} />
        <input type="hidden" name="keyTakeaways" value={JSON.stringify(cleanTakeaways(values.keyTakeaways))} />
        <input type="hidden" name="faqs" value={JSON.stringify(cleanFaqs(values.faqs))} />
        <input type="hidden" name="sources" value={JSON.stringify(cleanSources(values.sources))} />

        {/* ---- Main column ---- */}
        <div className="min-w-0 space-y-6">
          <div className="flex items-center gap-3">
            <Link href="/admin/posts" className="text-sm font-semibold text-soft hover:text-accent">
              ← All posts
            </Link>
            {status && <StatusBadge status={status} />}
          </div>

          {justCreated && !state.message && (
            <Notice tone="success">
              {justCreated === "published" ? "Published — the post is live." : "Draft saved. Keep writing, then publish when ready."}
            </Notice>
          )}
          {state.message && <Notice tone={state.ok ? "success" : "error"}>{state.message}</Notice>}

          <Field label="Title" htmlFor="title" error={errors.title} counter={{ value: values.title.length, max: 100 }}>
            <input
              id="title"
              name="title"
              required
              value={values.title}
              onChange={(e) => onTitleChange(e.target.value)}
              aria-invalid={Boolean(errors.title)}
              placeholder="How does … actually work?"
              className={`${inputClass} text-xl font-bold`}
            />
          </Field>

          <Field
            label="URL"
            htmlFor="slug"
            error={errors.slug}
            hint={published ? "Changing the URL of a published post breaks existing links to it." : "Short, lowercase, with the main keyword."}
          >
            <div className="flex items-center rounded-xl bg-ink ring-1 ring-line ring-inset focus-within:ring-2 focus-within:ring-accent">
              <span className="pl-4 font-mono text-sm text-muted">/{values.type}/</span>
              <input
                id="slug"
                name="slug"
                value={values.slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  set("slug", e.target.value);
                }}
                onBlur={(e) => set("slug", slugify(e.target.value))}
                aria-invalid={Boolean(errors.slug)}
                className="w-full bg-transparent py-3 pr-4 pl-1 font-mono text-sm text-paper focus:outline-none"
              />
            </div>
          </Field>

          <Field
            label="Summary"
            htmlFor="excerpt"
            error={errors.excerpt}
            hint="One or two sentences. Shown under the title, on cards and in Google."
            counter={{ value: values.excerpt.length, max: SEO_LIMITS.excerpt }}
          >
            <textarea
              id="excerpt"
              name="excerpt"
              rows={3}
              value={values.excerpt}
              onChange={(e) => set("excerpt", e.target.value)}
              aria-invalid={Boolean(errors.excerpt)}
              className={inputClass}
            />
          </Field>

          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <label htmlFor="content" className="text-sm font-bold">
                Article
              </label>
              <span className="font-mono text-xs text-muted">
                {values.content.trim() ? values.content.trim().split(/\s+/).length : 0} words · {readingMinutes(values.content)} min read
              </span>
            </div>
            <div className="overflow-hidden rounded-xl border border-line transition-colors focus-within:border-accent">
              <div className="flex flex-wrap items-center gap-1 border-b border-line bg-surface px-2 py-2">
                {(["write", "preview"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTab(t)}
                    className={`rounded-lg px-3 py-1.5 text-sm font-bold capitalize ${tab === t ? "bg-ink text-paper" : "text-muted hover:text-paper"}`}
                  >
                    {t}
                  </button>
                ))}
                {tab === "write" && (
                  <>
                    <span className="mx-1 h-5 w-px bg-line" aria-hidden />
                    {TOOLS.map((tool) => (
                      <button
                        key={tool.label}
                        type="button"
                        title={tool.title}
                        onClick={() => applyTool(tool)}
                        className="rounded-lg px-2.5 py-1.5 font-mono text-xs font-bold text-soft hover:bg-ink hover:text-paper"
                      >
                        {tool.label}
                      </button>
                    ))}
                    <button
                      type="button"
                      title="Insert a ready-made outline for this section"
                      onClick={insertTemplate}
                      className="rounded-lg px-2.5 py-1.5 font-mono text-xs font-bold text-global hover:bg-ink"
                    >
                      Template
                    </button>
                    {uploadEnabled && (
                      <button
                        type="button"
                        onClick={() => contentImageInput.current?.click()}
                        disabled={uploading !== null}
                        className="rounded-lg px-2.5 py-1.5 font-mono text-xs font-bold text-accent hover:bg-ink disabled:opacity-50"
                      >
                        {uploading === "content" ? "Uploading…" : "+ Image"}
                      </button>
                    )}
                  </>
                )}
              </div>
              <textarea
                ref={contentRef}
                id="content"
                name="content"
                value={values.content}
                onChange={(e) => set("content", e.target.value)}
                aria-invalid={Boolean(errors.content)}
                rows={24}
                placeholder={"Write in Markdown.\n\n## A heading\n\nA paragraph with **bold** text and a [link](https://example.com)."}
                className={`w-full resize-y bg-ink px-5 py-4 font-mono text-sm leading-7 text-paper focus:outline-none ${tab === "write" ? "" : "hidden"}`}
              />
              {tab === "preview" && (
                <div className="min-h-[30rem] bg-ink px-6 py-6">
                  {values.content.trim() ? <Markdown>{values.content}</Markdown> : <p className="text-muted">Nothing to preview yet.</p>}
                </div>
              )}
            </div>
            {errors.content && <p className="text-sm font-medium text-accent">{errors.content}</p>}
            <input
              ref={contentImageInput}
              type="file"
              accept="image/*"
              hidden
              onChange={(e) => {
                void handleUpload(e.target.files?.[0], "content");
                e.target.value = "";
              }}
            />
          </div>

          <div className="space-y-2 pt-4">
            <h2 className="text-xl font-extrabold tracking-[-0.02em]">SEO sections</h2>
            <p className="text-sm text-soft">Optional, but each one helps the post rank and earns readers&apos; trust.</p>
          </div>
          <TakeawaysEditor items={values.keyTakeaways} onChange={(items) => set("keyTakeaways", items)} error={errors.keyTakeaways} />
          <FaqEditor items={values.faqs} onChange={(items) => set("faqs", items)} error={errors.faqs} />
          <SourcesEditor items={values.sources} onChange={(items) => set("sources", items)} error={errors.sources} />
        </div>

        {/* ---- Sidebar ---- */}
        <aside className="space-y-6">
          <div className="space-y-3 rounded-3xl bg-surface p-5 ring-1 ring-line ring-inset">
            {canPublish ? (
              published ? (
                <>
                  <button name="intent" value="publish" disabled={saving} className="w-full rounded-full bg-accent px-5 py-3 font-bold text-ink hover:bg-accent-hover disabled:opacity-60">
                    {saving ? "Saving…" : "Update live post"}
                  </button>
                  <button name="intent" value="unpublish" disabled={saving} className="w-full rounded-full px-5 py-2.5 text-sm font-bold ring-1 ring-line hover:ring-accent disabled:opacity-60">
                    Unpublish (back to draft)
                  </button>
                </>
              ) : (
                <>
                  <button name="intent" value="publish" disabled={saving} className="w-full rounded-full bg-accent px-5 py-3 font-bold text-ink hover:bg-accent-hover disabled:opacity-60">
                    {saving ? "Saving…" : "Publish"}
                  </button>
                  <button name="intent" value="draft" disabled={saving} className="w-full rounded-full px-5 py-2.5 text-sm font-bold ring-1 ring-line hover:ring-accent disabled:opacity-60">
                    Save draft
                  </button>
                </>
              )
            ) : published ? (
              <p className="text-sm text-soft">This post is live. Ask an editor to change it.</p>
            ) : (
              <>
                <button name="intent" value="draft" disabled={saving} className="w-full rounded-full bg-accent px-5 py-3 font-bold text-ink hover:bg-accent-hover disabled:opacity-60">
                  {saving ? "Saving…" : "Save draft"}
                </button>
                <p className="text-xs text-muted">An editor will review and publish it.</p>
              </>
            )}
            {published && (
              <Link href={postPath(values.type, initial.slug)} target="_blank" className="block text-center text-sm font-semibold text-soft hover:text-accent">
                View live post ↗
              </Link>
            )}
          </div>

          <div className="space-y-5 rounded-3xl bg-surface p-5 ring-1 ring-line ring-inset">
            <Field label="Section" htmlFor="type">
              <select id="type" name="type" value={values.type} onChange={(e) => set("type", e.target.value as PostTypeValue)} className={inputClass}>
                {POST_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {postTypeLabels[t]}
                  </option>
                ))}
              </select>
            </Field>
            <Field
              label="Topic"
              htmlFor="categoryId"
              hint={categories.length === 0 ? <Link href="/admin/categories" className="text-accent">Add topics first</Link> : undefined}
            >
              <select id="categoryId" name="categoryId" value={values.categoryId} onChange={(e) => set("categoryId", e.target.value)} className={inputClass}>
                <option value="">No topic</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <div className="space-y-4 rounded-3xl bg-surface p-5 ring-1 ring-line ring-inset">
            <p className="text-sm font-bold">Cover image</p>
            {values.coverImageUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={values.coverImageUrl} alt="" className="aspect-video w-full rounded-xl object-cover" />
            )}
            {uploadEnabled && (
              <button
                type="button"
                onClick={() => coverInput.current?.click()}
                disabled={uploading !== null}
                className="w-full rounded-full px-4 py-2.5 text-sm font-bold ring-1 ring-line hover:ring-accent disabled:opacity-50"
              >
                {uploading === "cover" ? "Uploading…" : values.coverImageUrl ? "Replace image" : "Upload image"}
              </button>
            )}
            <input
              ref={coverInput}
              type="file"
              accept="image/*"
              hidden
              onChange={(e) => {
                void handleUpload(e.target.files?.[0], "cover");
                e.target.value = "";
              }}
            />
            {uploadError && <p className="text-sm font-medium text-accent">{uploadError}</p>}
            <Field label="Image link" htmlFor="coverImageUrl" error={errors.coverImageUrl} hint="1200×675 or larger, JPG/WebP.">
              <input
                id="coverImageUrl"
                name="coverImageUrl"
                type="url"
                value={values.coverImageUrl}
                onChange={(e) => set("coverImageUrl", e.target.value)}
                placeholder="https://"
                className={inputClass}
              />
            </Field>
            <Field label="Image description (alt text)" htmlFor="coverImageAlt" error={errors.coverImageAlt}>
              <input
                id="coverImageAlt"
                name="coverImageAlt"
                value={values.coverImageAlt}
                onChange={(e) => set("coverImageAlt", e.target.value)}
                placeholder="What the image shows, in one sentence"
                className={inputClass}
              />
            </Field>
          </div>

          <div className="space-y-4 rounded-3xl bg-surface p-5 ring-1 ring-line ring-inset">
            <Field
              label="Focus keyword"
              htmlFor="focusKeyword"
              error={errors.focusKeyword}
              hint="The phrase people type into Google, e.g. “how does inflation work”."
            >
              <input
                id="focusKeyword"
                name="focusKeyword"
                value={values.focusKeyword}
                onChange={(e) => set("focusKeyword", e.target.value)}
                className={inputClass}
              />
            </Field>
            <SeoScore checks={checks} />
          </div>

          <div className="space-y-4 rounded-3xl bg-surface p-5 ring-1 ring-line ring-inset">
            <p className="text-sm font-bold">Google preview</p>
            <div className="rounded-xl bg-ink p-4 ring-1 ring-line ring-inset">
              <p className="truncate font-mono text-[11px] text-muted">thedecoderz.com › {values.type} › {values.slug || "…"}</p>
              <p className="mt-1 line-clamp-2 text-base font-semibold text-[#8ab4f8]">{previewTitle}</p>
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-soft">{previewDescription}</p>
            </div>
            <Field label="SEO title" htmlFor="seoTitle" hint="Optional. Defaults to the post title." counter={{ value: values.seoTitle.length, max: SEO_LIMITS.title }}>
              <input id="seoTitle" name="seoTitle" value={values.seoTitle} onChange={(e) => set("seoTitle", e.target.value)} className={inputClass} />
            </Field>
            <Field
              label="Meta description"
              htmlFor="seoDescription"
              hint="Optional. Defaults to the summary."
              counter={{ value: values.seoDescription.length, max: SEO_LIMITS.description }}
            >
              <textarea id="seoDescription" name="seoDescription" rows={3} value={values.seoDescription} onChange={(e) => set("seoDescription", e.target.value)} className={inputClass} />
            </Field>
          </div>
        </aside>
      </form>

      {!isNew && (canPublish || !published) && (
        <form
          action={deletePost.bind(null, initial.id)}
          onSubmit={(e) => {
            if (!confirm("Delete this post permanently? This cannot be undone.")) e.preventDefault();
          }}
          className="mt-10 border-t border-line pt-6"
        >
          <button type="submit" className="text-sm font-semibold text-muted hover:text-accent">
            Delete post
          </button>
        </form>
      )}
    </>
  );
}
