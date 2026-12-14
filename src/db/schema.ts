import { sql } from "drizzle-orm";
import { index, jsonb, pgEnum, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

/**
 * Database schema. After changing this file run `npm run db:generate` to create
 * a migration in /drizzle, then `npm run db:migrate` to apply it.
 */

export const userRole = pgEnum("user_role", ["admin", "editor", "author"]);
// New content types (study_abroad, ...) are added here + a migration.
export const postType = pgEnum("post_type", ["news", "blog"]);
export const postStatus = pgEnum("post_status", ["draft", "published"]);

const timestamps = {
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
};

export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  role: userRole("role").notNull().default("author"),
  bio: text("bio"),
  ...timestamps,
});

export const sessions = pgTable(
  "sessions",
  {
    /** SHA-256 of the cookie token — the raw token is never stored. */
    id: text("id").primaryKey(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index("sessions_user_idx").on(t.userId)],
);

export const categories = pgTable("categories", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  description: text("description"),
  ...timestamps,
});

export const posts = pgTable(
  "posts",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    type: postType("type").notNull(),
    status: postStatus("status").notNull().default("draft"),
    title: text("title").notNull(),
    slug: text("slug").notNull().unique(),
    excerpt: text("excerpt").notNull().default(""),
    /** Markdown. */
    content: text("content").notNull().default(""),
    coverImageUrl: text("cover_image_url"),
    coverImageAlt: text("cover_image_alt"),
    categoryId: uuid("category_id").references(() => categories.id, { onDelete: "set null" }),
    authorId: uuid("author_id").references(() => users.id, { onDelete: "set null" }),
    seoTitle: text("seo_title"),
    seoDescription: text("seo_description"),
    /** The one search phrase this post should rank for. Editor-only (drives the SEO checklist). */
    focusKeyword: text("focus_keyword"),
    /** 3–5 one-line points shown at the top of the article. */
    keyTakeaways: jsonb("key_takeaways").$type<string[]>().notNull().default([]),
    /** Shown under the article and as FAQPage structured data. */
    faqs: jsonb("faqs").$type<{ q: string; a: string }[]>().notNull().default([]),
    /** Where the facts come from: shown as "Sources" and as schema.org citations. */
    sources: jsonb("sources").$type<{ title: string; url: string }[]>().notNull().default([]),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    ...timestamps,
  },
  (t) => [
    index("posts_listing_idx").on(t.type, t.status, t.publishedAt.desc()),
    index("posts_published_idx")
      .on(t.publishedAt.desc())
      .where(sql`${t.status} = 'published'`),
  ],
);

export type User = typeof users.$inferSelect;
export type Post = typeof posts.$inferSelect;
export type Category = typeof categories.$inferSelect;
export type PostType = (typeof postType.enumValues)[number];
export type PostStatus = (typeof postStatus.enumValues)[number];
export type UserRole = (typeof userRole.enumValues)[number];
