import "server-only";
import { asc, desc, eq } from "drizzle-orm";
import { getDb, schema } from "@/db";
import type { SessionUser } from "@/lib/auth/session";

/** Uncached reads for the admin panel — editors always see the latest data. */

const { posts, users, categories } = schema;

export async function listPostsForAdmin(user: SessionUser) {
  return getDb()
    .select({
      id: posts.id,
      type: posts.type,
      status: posts.status,
      title: posts.title,
      slug: posts.slug,
      updatedAt: posts.updatedAt,
      publishedAt: posts.publishedAt,
      author: users.name,
    })
    .from(posts)
    .leftJoin(users, eq(users.id, posts.authorId))
    .where(user.role === "author" ? eq(posts.authorId, user.id) : undefined)
    .orderBy(desc(posts.updatedAt));
}

export async function getPostForEdit(id: string) {
  const [post] = await getDb().select().from(posts).where(eq(posts.id, id)).limit(1);
  return post ?? null;
}

export async function listCategories() {
  return getDb()
    .select({ id: categories.id, name: categories.name, slug: categories.slug, description: categories.description })
    .from(categories)
    .orderBy(asc(categories.name));
}
