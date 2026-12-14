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
