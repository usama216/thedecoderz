import Link from "next/link";
import type { AdminPostRow } from "@/lib/posts/admin-queries";
import { formatDate, postPath, postTypeLabels } from "@/lib/posts/shared";
import { StatusBadge } from "./ui";

/** The posts list used on the overview and on /admin/posts. */
export function PostsTable({ posts, compact = false }: { posts: AdminPostRow[]; compact?: boolean }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead className="border-b border-line font-mono text-[11px] tracking-[0.14em] text-muted">
          <tr>
            <th className="px-6 py-3 font-medium">TITLE</th>
            <th className="px-4 py-3 font-medium">SECTION</th>
            {!compact && <th className="px-4 py-3 font-medium">TOPIC</th>}
            <th className="px-4 py-3 font-medium">STATUS</th>
            <th className="px-4 py-3 font-medium">UPDATED</th>
            <th className="px-6 py-3 font-medium">
              <span className="sr-only">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {posts.map((post) => (
            <tr key={post.id} className="hover:bg-ink/40">
              <td className="max-w-md px-6 py-4">
                <Link href={`/admin/posts/${post.id}`} className="line-clamp-2 font-bold text-paper hover:text-accent">
                  {post.title}
                </Link>
                {post.author && <p className="mt-0.5 text-xs text-muted">by {post.author}</p>}
              </td>
              <td className="px-4 py-4 text-soft">{postTypeLabels[post.type]}</td>
              {!compact && <td className="px-4 py-4 text-soft">{post.category ?? <span className="text-muted">—</span>}</td>}
              <td className="px-4 py-4">
                <StatusBadge status={post.status} />
              </td>
              <td className="px-4 py-4 whitespace-nowrap text-soft">{formatDate(post.updatedAt.toISOString())}</td>
              <td className="px-6 py-4 text-right whitespace-nowrap">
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
  );
}
