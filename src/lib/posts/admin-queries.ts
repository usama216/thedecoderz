import "server-only";
import { and, asc, count, desc, eq, ilike, or, sql } from "drizzle-orm";
import { getDb, schema } from "@/db";
import type { SessionUser } from "@/lib/auth/session";
import type { PostTypeValue } from "./shared";

/** Uncached reads for the admin panel — editors always see the latest data. */

const { posts, users, categories } = schema;

export type AdminPostFilters = {
  type?: PostTypeValue;
  status?: "draft" | "published";
  q?: string;
  categoryId?: string;
};

/** Authors only ever see their own posts. */
const visibleTo = (user: SessionUser) => (user.role === "author" ? eq(posts.authorId, user.id) : undefined);

export async function listPostsForAdmin(user: SessionUser, filters: AdminPostFilters = {}, limit = 200) {
  const q = filters.q?.trim();
  const pattern = q ? `%${q.replace(/[%_\\]/g, (c) => `\\${c}`)}%` : null;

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
      category: categories.name,
    })
    .from(posts)
    .leftJoin(users, eq(users.id, posts.authorId))
    .leftJoin(categories, eq(categories.id, posts.categoryId))
    .where(
      and(
        visibleTo(user),
        filters.type ? eq(posts.type, filters.type) : undefined,
        filters.status ? eq(posts.status, filters.status) : undefined,
        filters.categoryId ? eq(posts.categoryId, filters.categoryId) : undefined,
        pattern ? or(ilike(posts.title, pattern), ilike(posts.slug, pattern)) : undefined,
      ),
    )
    .orderBy(desc(posts.updatedAt))
    .limit(limit);
}

export type AdminPostRow = Awaited<ReturnType<typeof listPostsForAdmin>>[number];

/** Numbers for the overview page, scoped to what the user can see. */
export async function getDashboardStats(user: SessionUser) {
  const db = getDb();
  const [byTypeStatus, [topicCount], [teamCount], [lastWeek]] = await Promise.all([
    db
      .select({ type: posts.type, status: posts.status, n: count() })
      .from(posts)
      .where(visibleTo(user))
      .groupBy(posts.type, posts.status),
    db.select({ n: count() }).from(categories),
    db.select({ n: count() }).from(users),
    db
      .select({ n: count() })
      .from(posts)
      .where(
        and(
          visibleTo(user),
          eq(posts.status, "published"),
          sql`${posts.publishedAt} > now() - interval '7 days'`,
        ),
      ),
  ]);

  const total = (filter: (row: (typeof byTypeStatus)[number]) => boolean) =>
    byTypeStatus.filter(filter).reduce((sum, row) => sum + Number(row.n), 0);

  return {
    total: total(() => true),
    published: total((r) => r.status === "published"),
    drafts: total((r) => r.status === "draft"),
    news: total((r) => r.type === "news"),
    blog: total((r) => r.type === "blog"),
    publishedThisWeek: Number(lastWeek.n),
    topics: Number(topicCount.n),
    team: Number(teamCount.n),
  };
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

/** Topics with how many posts (all statuses) and how many are live. */
export async function listCategoriesWithCounts() {
  return getDb()
    .select({
      id: categories.id,
      name: categories.name,
      slug: categories.slug,
      description: categories.description,
      total: count(posts.id),
      published: sql<number>`count(${posts.id}) filter (where ${posts.status} = 'published')`.mapWith(Number),
    })
    .from(categories)
    .leftJoin(posts, eq(posts.categoryId, categories.id))
    .groupBy(categories.id)
    .orderBy(asc(categories.name));
}

export async function listTeam() {
  const rows = await getDb()
    .select({
      id: users.id,
      name: users.name,
      email: users.email,
      role: users.role,
      createdAt: users.createdAt,
      posts: count(posts.id),
    })
    .from(users)
    .leftJoin(posts, eq(posts.authorId, users.id))
    .groupBy(users.id)
    .orderBy(asc(users.createdAt));
  return rows.map((r) => ({ ...r, posts: Number(r.posts) }));
}

export async function getUserProfile(id: string) {
  const [row] = await getDb()
    .select({ id: users.id, name: users.name, email: users.email, role: users.role, bio: users.bio })
    .from(users)
    .where(eq(users.id, id))
    .limit(1);
  return row ?? null;
}
