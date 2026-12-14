import Link from "next/link";
import { Container } from "@/components/ui/primitives";
import { listPublishedPosts, type PostDetail } from "@/lib/posts/queries";
import { formatDate, postPath, postTypeLabels } from "@/lib/posts/shared";
import { JsonLd, articleSchema, breadcrumbSchema, faqSchema } from "@/lib/seo/json-ld";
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
          keywords: [post.focusKeyword, post.category?.name].filter((k): k is string => Boolean(k)),
          citations: post.sources,
        })}
      />
      {post.faqs.length > 0 && <JsonLd data={faqSchema(post.faqs)} />}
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

        {post.keyTakeaways.length > 0 && (
          <Container className="mt-10 max-w-3xl">
            <aside aria-labelledby="key-takeaways" className="rounded-3xl bg-surface p-7 ring-1 ring-line ring-inset">
              <h2 id="key-takeaways" className="font-mono text-xs tracking-[0.2em] text-accent">
                KEY TAKEAWAYS
              </h2>
              <ul className="mt-4 space-y-3">
                {post.keyTakeaways.map((point, i) => (
                  <li key={i} className="flex gap-3 text-lg leading-snug">
                    <span aria-hidden className="mt-2.5 size-1.5 flex-none rounded-full bg-accent" />
                    {point}
                  </li>
                ))}
              </ul>
            </aside>
          </Container>
        )}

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

          {post.faqs.length > 0 && (
            <section aria-labelledby="faq" className="mt-16 border-t border-line pt-12">
              <h2 id="faq" className="text-3xl font-extrabold tracking-[-0.03em]">
                Frequently asked questions
              </h2>
              <div className="mt-8 space-y-8">
                {post.faqs.map((item, i) => (
                  <div key={i}>
                    <h3 className="text-xl font-bold tracking-[-0.02em]">{item.q}</h3>
                    <p className="mt-2 text-lg leading-relaxed whitespace-pre-line text-soft">{item.a}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {post.sources.length > 0 && (
            <section aria-labelledby="sources" className="mt-16 border-t border-line pt-12">
              <h2 id="sources" className="font-mono text-xs tracking-[0.2em] text-muted">
                SOURCES
              </h2>
              <ol className="mt-5 list-decimal space-y-2 pl-5 text-soft marker:font-mono marker:text-sm marker:text-muted">
                {post.sources.map((src, i) => (
                  <li key={i}>
                    <a href={src.url} target="_blank" rel="noopener noreferrer" className="underline decoration-line underline-offset-4 hover:text-accent hover:decoration-accent">
                      {src.title}
                    </a>
                  </li>
                ))}
              </ol>
            </section>
          )}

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
