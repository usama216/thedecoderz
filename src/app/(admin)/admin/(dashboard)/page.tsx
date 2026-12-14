import Link from "next/link";
import { StatusBadge } from "@/components/admin/ui";
import { requireUser } from "@/lib/auth/session";
import { listPostsForAdmin } from "@/lib/posts/admin-queries";
import { formatDate, postPath, postTypeLabels } from "@/lib/posts/shared";

export const metadata = { title: "Posts" };

export default async function AdminPostsPage() {
  const user = await requireUser();
  const posts = await listPostsForAdmin(user);

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-extrabold tracking-[-0.04em]">Posts</h1>
          <p className="mt-1 text-soft">
            {posts.length} total · {posts.filter((p) => p.status === "published").length} published
          </p>
        </div>
        <Link href="/admin/posts/new" className="rounded-full bg-accent px-5 py-2.5 font-bold text-ink hover:bg-accent-hover">
          + New post
        </Link>
      </div>

      {posts.length === 0 ? (
        <div className="mt-10 rounded-3xl bg-surface p-10 text-center ring-1 ring-line ring-inset">
          <p className="text-2xl font-extrabold">No posts yet.</p>
          <p className="mt-2 text-soft">Write your first story — it stays a draft until you publish it.</p>
        </div>
      ) : (
        <div className="mt-8 overflow-x-auto rounded-3xl ring-1 ring-line ring-inset">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-line font-mono text-[11px] tracking-[0.14em] text-muted">
              <tr>
                <th className="px-5 py-3 font-medium">TITLE</th>
                <th className="px-5 py-3 font-medium">SECTION</th>
                <th className="px-5 py-3 font-medium">STATUS</th>
                <th className="px-5 py-3 font-medium">UPDATED</th>
                <th className="px-5 py-3 font-medium">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {posts.map((post) => (
                <tr key={post.id} className="hover:bg-surface/60">
                  <td className="px-5 py-4">
                    <Link href={`/admin/posts/${post.id}`} className="font-bold text-paper hover:text-accent">
                      {post.title}
                    </Link>
                    {post.author && <p className="mt-0.5 text-xs text-muted">by {post.author}</p>}
                  </td>
                  <td className="px-5 py-4 text-soft">{postTypeLabels[post.type]}</td>
                  <td className="px-5 py-4">
                    <StatusBadge status={post.status} />
                  </td>
                  <td className="px-5 py-4 text-soft">{formatDate(post.updatedAt.toISOString())}</td>
                  <td className="px-5 py-4 text-right whitespace-nowrap">
                    <Link href={`/admin/posts/${post.id}`} className="font-semibold text-accent hover:underline">
                      Edit
                    </Link>
                    {post.status === "published" && (
                      <Link href={postPath(post.type, post.slug)} target="_blank" className="ml-4 font-semibold text-soft hover:text-paper">
                        View ↗
                      </Link>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
