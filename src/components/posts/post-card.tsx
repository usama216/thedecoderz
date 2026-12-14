import Link from "next/link";
import type { PostSummary } from "@/lib/posts/queries";
import { formatDate, postPath, postTypeLabels } from "@/lib/posts/shared";
import { CoverImage } from "./cover-image";

export function PostMeta({ post }: { post: Pick<PostSummary, "publishedAt" | "readingMinutes"> }) {
  return (
    <p className="font-mono text-xs tracking-[0.12em] text-muted">
      <time dateTime={post.publishedAt}>{formatDate(post.publishedAt).toUpperCase()}</time>
      <span aria-hidden> · </span>
      {post.readingMinutes} MIN READ
    </p>
  );
}

export function PostCard({ post, showType = false }: { post: PostSummary; showType?: boolean }) {
  const label = showType ? postTypeLabels[post.type] : (post.category?.name ?? postTypeLabels[post.type]);
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-3xl bg-surface ring-1 ring-line ring-inset transition-transform duration-300 hover:-translate-y-1">
      <CoverImage
        src={post.coverImageUrl}
        alt={post.coverImageAlt}
        sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
      />
      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase">{label}</p>
        <h3 className="mt-3 text-xl leading-tight font-extrabold tracking-[-0.02em] text-balance sm:text-2xl">
          <Link href={postPath(post.type, post.slug)} className="after:absolute after:inset-0 group-hover:text-accent">
            {post.title}
          </Link>
        </h3>
        {post.excerpt && <p className="mt-3 line-clamp-3 leading-relaxed text-soft">{post.excerpt}</p>}
        <div className="mt-auto pt-5">
          <PostMeta post={post} />
        </div>
      </div>
    </article>
  );
}
