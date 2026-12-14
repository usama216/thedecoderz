import Link from "next/link";
import { Container } from "@/components/ui/primitives";
import { listPublishedPosts, type PostDetail } from "@/lib/posts/queries";
import { formatDate, postPath, postTypeLabels } from "@/lib/posts/shared";
import { JsonLd, articleSchema, breadcrumbSchema } from "@/lib/seo/json-ld";
import { CoverImage } from "./cover-image";
import { Markdown } from "./markdown";
import { PostCard, PostMeta } from "./post-card";

export async function PostArticle({ post }: { post: PostDetail }) {
  const section = postTypeLabels[post.type];
  const path = postPath(post.type, post.slug);
  const more = await listPublishedPosts({ type: post.type, limit: 3, excludeId: post.id });

  return (
    <>
      <JsonLd
        data={articleSchema({
          type: post.type,
          title: post.title,
          description: post.seoDescription || post.excerpt,
          path,
          image: post.coverImageUrl,
          publishedAt: post.publishedAt,
          updatedAt: post.updatedAt,
          author: post.author,
          section: post.category?.name ?? section,
          wordCount: post.content.trim().split(/\s+/).length,
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: section, path: `/${post.type}` },
          { name: post.title, path },
        ])}
      />

      <article>
        <Container className="max-w-3xl pt-12 sm:pt-16">
          <nav aria-label="Breadcrumb" className="font-mono text-xs tracking-[0.16em] text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-accent">
                  HOME
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href={`/${post.type}`} className="hover:text-accent">
                  {section.toUpperCase()}
                </Link>
              </li>
            </ol>
          </nav>

          {post.category && (
            <p className="mt-10 font-mono text-xs tracking-[0.18em] text-accent uppercase">
              <Link href={`/topics/${post.category.slug}`} className="hover:underline">
                {post.category.name}
              </Link>
            </p>
          )}
          <h1 className="mt-4 text-4xl leading-[1.02] font-extrabold tracking-[-0.04em] text-balance sm:text-6xl">
            {post.title}
          </h1>
          {post.excerpt && <p className="mt-6 text-xl leading-relaxed text-soft">{post.excerpt}</p>}

          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-line py-4">
            {post.author && <p className="font-bold">By {post.author}</p>}
            <PostMeta post={post} />
            {post.updatedAt.slice(0, 10) !== post.publishedAt.slice(0, 10) && (
              <p className="font-mono text-xs tracking-[0.12em] text-muted">
                UPDATED <time dateTime={post.updatedAt}>{formatDate(post.updatedAt).toUpperCase()}</time>
              </p>
            )}
          </div>
        </Container>

        {post.coverImageUrl && (
          <Container className="mt-10 max-w-5xl">
            <figure>
              <CoverImage
                src={post.coverImageUrl}
                alt={post.coverImageAlt}
                sizes="(min-width: 1024px) 1024px, 100vw"
                priority
                className="rounded-3xl"
              />
              {post.coverImageAlt && (
                <figcaption className="mt-3 text-center text-sm text-muted">{post.coverImageAlt}</figcaption>
              )}
            </figure>
          </Container>
        )}

        <Container className="mt-12 max-w-3xl pb-20">
          <Markdown>{post.content}</Markdown>

          <aside className="mt-16 rounded-3xl bg-surface p-7 ring-1 ring-line ring-inset">
            <p className="font-extrabold">Spotted a mistake?</p>
            <p className="mt-2 text-soft">
              We correct errors openly. <Link href="/contact" className="font-semibold text-accent underline-offset-4 hover:underline">Tell us</Link>{" "}
              — and read our <Link href="/editorial-policy" className="font-semibold text-accent underline-offset-4 hover:underline">editorial policy</Link>.
            </p>
          </aside>
        </Container>
      </article>

      {more.length > 0 && (
        <section className="border-t border-line py-20">
          <Container>
            <h2 className="text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
              More from <span className="text-accent">{section}</span>
            </h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((p) => (
                <PostCard key={p.id} post={p} />
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
