import Link from "next/link";
import { z } from "zod";
import { Icon } from "@/components/admin/icons";
import { PostsTable } from "@/components/admin/posts-table";
import { EmptyState, inputClass, PageHeader, Panel, primaryButtonClass } from "@/components/admin/ui";
import { requireUser } from "@/lib/auth/session";
import { listPostsForAdmin } from "@/lib/posts/admin-queries";
import { POST_TYPES, postTypeLabels } from "@/lib/posts/shared";

export const metadata = { title: "Posts" };

const filtersSchema = z.object({
  type: z.enum(POST_TYPES).optional().catch(undefined),
  status: z.enum(["draft", "published"]).optional().catch(undefined),
  q: z.string().max(100).optional().catch(undefined),
});

const statusTabs = [
  { label: "All", value: undefined },
  { label: "Published", value: "published" },
  { label: "Drafts", value: "draft" },
] as const;

export default async function AdminPostsPage({ searchParams }: PageProps<"/admin/posts">) {
  const user = await requireUser();
  const filters = filtersSchema.parse(await searchParams);
  const posts = await listPostsForAdmin(user, filters);

  const title = filters.type ? postTypeLabels[filters.type] : "All posts";
  const hrefWith = (status?: string) => {
    const params = new URLSearchParams();
    if (filters.type) params.set("type", filters.type);
    if (status) params.set("status", status);
    if (filters.q) params.set("q", filters.q);
    const query = params.toString();
    return query ? `/admin/posts?${query}` : "/admin/posts";
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={title}
        description={`${posts.length} ${posts.length === 1 ? "post" : "posts"}${filters.q ? ` matching “${filters.q}”` : ""}`}
        actions={
          <Link href={filters.type ? `/admin/posts/new?type=${filters.type}` : "/admin/posts/new"} className={primaryButtonClass}>
            + New {filters.type ? postTypeLabels[filters.type].toLowerCase() : "post"}
          </Link>
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <nav aria-label="Filter by status" className="flex gap-1 rounded-full bg-surface p-1 ring-1 ring-line ring-inset">
          {statusTabs.map((tab) => (
            <Link
              key={tab.label}
              href={hrefWith(tab.value)}
              aria-current={filters.status === tab.value ? "page" : undefined}
              className="rounded-full px-4 py-1.5 text-sm font-semibold text-soft hover:text-paper aria-[current=page]:bg-paper aria-[current=page]:text-ink"
            >
              {tab.label}
            </Link>
          ))}
        </nav>

        <form action="/admin/posts" className="relative w-full sm:w-72">
          {filters.type && <input type="hidden" name="type" value={filters.type} />}
          {filters.status && <input type="hidden" name="status" value={filters.status} />}
          <Icon name="search" className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted" />
          <label htmlFor="q" className="sr-only">
            Search posts
          </label>
          <input id="q" name="q" type="search" defaultValue={filters.q} placeholder="Search titles…" className={`${inputClass} py-2.5 pl-10`} />
        </form>
      </div>

      {posts.length ? (
        <Panel>
          <PostsTable posts={posts} />
        </Panel>
      ) : (
        <EmptyState title={filters.q || filters.status ? "Nothing matches these filters." : "No posts here yet."}>
          {filters.q || filters.status ? (
            <Link href={hrefWith()} className="text-accent hover:underline">
              Clear filters
            </Link>
          ) : (
            "Write your first story — it stays a draft until you publish it."
          )}
        </EmptyState>
      )}
    </div>
  );
}
