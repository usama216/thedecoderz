/** Helpers shared by server and client code (no database access here). */

export const POST_TYPES = ["news", "blog"] as const;
export type PostTypeValue = (typeof POST_TYPES)[number];

export const postTypeLabels: Record<PostTypeValue, string> = {
  news: "News",
  blog: "Blog",
};

/** Public URL path of a post. Each type lives under its own section. */
export const postPath = (type: PostTypeValue, slug: string) => `/${type}/${slug}`;

export function slugify(input: string): string {
  return input
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/g, "");
}

const WORDS_PER_MINUTE = 220;

export function readingMinutes(markdown: string): number {
  const words = markdown.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Karachi",
});

export const formatDate = (iso: string) => dateFormat.format(new Date(iso));

/** SEO field limits (characters) shown as counters in the editor. */
export const SEO_LIMITS = { title: 60, description: 160, excerpt: 300 } as const;

// ---- SEO extras (editor ↔ server ↔ article) --------------------------------

export type Faq = { q: string; a: string };
export type Source = { title: string; url: string };

/** Limits for the SEO sections in the editor. */
export const EXTRA_LIMITS = { takeaways: 6, faqs: 8, sources: 15 } as const;

/** Drops rows the writer left empty, so half-filled forms don't fail validation. */
export const cleanTakeaways = (items: string[]) => items.map((t) => t.trim()).filter(Boolean);
export const cleanFaqs = (items: Faq[]) =>
  items.map((f) => ({ q: f.q.trim(), a: f.a.trim() })).filter((f) => f.q || f.a);
export const cleanSources = (items: Source[]) =>
  items.map((s) => ({ title: s.title.trim(), url: s.url.trim() })).filter((s) => s.title || s.url);

/** Ready-made article outlines, inserted by the editor's "Template" button. */
export const ARTICLE_TEMPLATES: Record<PostTypeValue, string> = {
  news: `## What happened

Explain the event in two or three plain sentences: who, what, when, where.

## Why it matters

How this affects ordinary people — money, daily life, the future.

## The background

The short history a reader needs to understand the story.

## What happens next

Dates, decisions and things to watch.
`,
  blog: `## The short answer

Answer the question in two or three sentences, right at the top.

## The background

Where this comes from, in plain words.

## How it works

Break it down step by step. Use a numbered list if it helps.

## What it means for you

The practical takeaway for the reader.

## Myth vs fact

A common misunderstanding, and what is actually true.
`,
};
