import "server-only";
import { and, asc, count, desc, eq, ne, sql } from "drizzle-orm";
import { cacheLife, cacheTag } from "next/cache";
import { getDb, schema } from "@/db";
import type { Faq, PostTypeValue, Source } from "./shared";

/**
 * Public, cached reads. Every function here is tagged POSTS_TAG and cached
 * until a post is saved (the admin actions call updateTag(POSTS_TAG)), so
 * readers are served from cache and the database is only hit after changes.
 */
export const POSTS_TAG = "posts";

const { posts, users, categories } = schema;

export type PostSummary = {
  id: string;
  type: PostTypeValue;
  title: string;
  slug: string;
  excerpt: string;
  coverImageUrl: string | null;
  coverImageAlt: string | null;
  publishedAt: string;
  updatedAt: string;
  readingMinutes: number;
  author: string | null;
  category: { name: string; slug: string } | null;
};

export type PostDetail = PostSummary & {
  content: string;
  seoTitle: string | null;
  seoDescription: string | null;
  focusKeyword: string | null;
  keyTakeaways: string[];
  faqs: Faq[];
  sources: Source[];
};

const summaryColumns = {
  id: posts.id,
  type: posts.type,
  title: posts.title,
  slug: posts.slug,
  excerpt: posts.excerpt,
  coverImageUrl: posts.coverImageUrl,
  coverImageAlt: posts.coverImageAlt,
  publishedAt: posts.publishedAt,
  updatedAt: posts.updatedAt,
  // ~6 characters per word, 220 words per minute
  readingMinutes: sql<number>`greatest(1, round(char_length(${posts.content}) / 6.0 / 220))::int`,
  author: users.name,
  categoryName: categories.name,
  categorySlug: categories.slug,
};

type SummaryRow = {
  id: string;
  type: PostTypeValue;
  title: string;
  slug: string;
  excerpt: string;
  coverImageUrl: string | null;
  coverImageAlt: string | null;
  publishedAt: Date | null;
  updatedAt: Date;
  readingMinutes: number;
  author: string | null;
  categoryName: string | null;
  categorySlug: string | null;
};

function toSummary(row: SummaryRow): PostSummary {
  return {
    id: row.id,
    type: row.type,
    title: row.title,
    slug: row.slug,
    excerpt: row.excerpt,
    coverImageUrl: row.coverImageUrl,
    coverImageAlt: row.coverImageAlt,
    publishedAt: (row.publishedAt ?? row.updatedAt).toISOString(),
    updatedAt: row.updatedAt.toISOString(),
    readingMinutes: Number(row.readingMinutes),
    author: row.author,
    category: row.categoryName && row.categorySlug ? { name: row.categoryName, slug: row.categorySlug } : null,
  };
}

const isPublished = eq(posts.status, "published");

export async function listPublishedPosts({
  type,
  limit = 50,
  excludeId,
  categorySlug,
}: { type?: PostTypeValue; limit?: number; excludeId?: string; categorySlug?: string } = {}): Promise<PostSummary[]> {
  "use cache";
  cacheTag(POSTS_TAG);
  cacheLife("max");

  const rows = await getDb()
    .select(summaryColumns)
    .from(posts)
    .leftJoin(users, eq(users.id, posts.authorId))
    .leftJoin(categories, eq(categories.id, posts.categoryId))
    .where(
      and(
        isPublished,
        type ? eq(posts.type, type) : undefined,
        excludeId ? ne(posts.id, excludeId) : undefined,
        categorySlug ? eq(categories.slug, categorySlug) : undefined,
      ),
    )
    .orderBy(desc(posts.publishedAt))
    .limit(limit);

  return rows.map(toSummary);
}

export async function getPublishedPost(type: PostTypeValue, slug: string): Promise<PostDetail | null> {
  "use cache";
  cacheTag(POSTS_TAG);
  cacheLife("max");

  const [row] = await getDb()
    .select({
      ...summaryColumns,
      content: posts.content,
      seoTitle: posts.seoTitle,
      seoDescription: posts.seoDescription,
      focusKeyword: posts.focusKeyword,
      keyTakeaways: posts.keyTakeaways,
      faqs: posts.faqs,
      sources: posts.sources,
    })
    .from(posts)
    .leftJoin(users, eq(users.id, posts.authorId))
    .leftJoin(categories, eq(categories.id, posts.categoryId))
    .where(and(isPublished, eq(posts.type, type), eq(posts.slug, slug)))
    .limit(1);

  if (!row) return null;
  return {
    ...toSummary(row),
    content: row.content,
    seoTitle: row.seoTitle,
    seoDescription: row.seoDescription,
    focusKeyword: row.focusKeyword,
    keyTakeaways: row.keyTakeaways ?? [],
    faqs: row.faqs ?? [],
    sources: row.sources ?? [],
  };
}

/** Slugs to prerender at build time (most recent first). */
export async function listPublishedSlugs(type: PostTypeValue, limit = 200): Promise<string[]> {
  "use cache";
  cacheTag(POSTS_TAG);
  cacheLife("max");

  const rows = await getDb()
    .select({ slug: posts.slug })
    .from(posts)
    .where(and(isPublished, eq(posts.type, type)))
    .orderBy(desc(posts.publishedAt))
    .limit(limit);
  return rows.map((r) => r.slug);
}

export async function listSitemapPosts(): Promise<{ type: PostTypeValue; slug: string; updatedAt: string }[]> {
  "use cache";
  cacheTag(POSTS_TAG);
  cacheLife("max");

  const rows = await getDb()
    .select({ type: posts.type, slug: posts.slug, updatedAt: posts.updatedAt })
    .from(posts)
    .where(isPublished)
    .orderBy(desc(posts.publishedAt));
  return rows.map((r) => ({ ...r, updatedAt: r.updatedAt.toISOString() }));
}

// ---- Topics (categories) ---------------------------------------------------

export type Topic = { name: string; slug: string; description: string | null; count: number; updatedAt: string };

/** Topics that have at least one published post — empty topics stay off the site. */
export async function listTopics(): Promise<Topic[]> {
  "use cache";
  cacheTag(POSTS_TAG);
  cacheLife("max");

  const rows = await getDb()
    .select({
      name: categories.name,
      slug: categories.slug,
      description: categories.description,
      count: count(posts.id),
      updatedAt: sql<Date>`max(${posts.updatedAt})`,
    })
    .from(categories)
    .innerJoin(posts, and(eq(posts.categoryId, categories.id), isPublished))
    .groupBy(categories.id)
    .orderBy(asc(categories.name));

  return rows.map((r) => ({ ...r, count: Number(r.count), updatedAt: new Date(r.updatedAt).toISOString() }));
}

export async function getTopic(slug: string): Promise<Topic | null> {
  const topics = await listTopics();
  return topics.find((t) => t.slug === slug) ?? null;
}
