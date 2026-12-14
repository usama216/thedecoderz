import Link from "next/link";
import { notFound } from "next/navigation";
import { PostCard } from "@/components/posts/post-card";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { getTopic, listPublishedPosts, listTopics } from "@/lib/posts/queries";
import { PLACEHOLDER_SLUG } from "@/lib/posts/route-helpers";
import { postPath } from "@/lib/posts/shared";
import { JsonLd, breadcrumbSchema, collectionSchema } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export async function generateStaticParams() {
  const topics = await listTopics();
  return topics.length ? topics.map((t) => ({ slug: t.slug })) : [{ slug: PLACEHOLDER_SLUG }];
}

const describe = (topic: { name: string; description: string | null }) =>
  topic.description || `${topic.name}, explained simply: the latest news and in-depth explainers from The Decoderz.`;

export async function generateMetadata({ params }: PageProps<"/topics/[slug]">) {
  const { slug } = await params;
  const topic = slug === PLACEHOLDER_SLUG ? null : await getTopic(slug);
  if (!topic) return {};
  return pageMetadata({
    title: `${topic.name} — Explained Simply`,
    description: describe(topic),
    path: `/topics/${topic.slug}`,
  });
}

export default async function TopicPage({ params }: PageProps<"/topics/[slug]">) {
  const { slug } = await params;
  const topic = slug === PLACEHOLDER_SLUG ? null : await getTopic(slug);
  if (!topic) notFound();

  const posts = await listPublishedPosts({ categorySlug: topic.slug, limit: 60 });
  const path = `/topics/${topic.slug}`;

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Topics", path: "/topics" },
          { name: topic.name, path },
        ])}
      />
      <JsonLd
        data={collectionSchema({
          name: topic.name,
          description: describe(topic),
          path,
          items: posts.map((p) => ({ name: p.title, path: postPath(p.type, p.slug) })),
        })}
      />
      <Container className="pt-12 pb-24 sm:pt-16 sm:pb-32">
        <nav aria-label="Breadcrumb" className="font-mono text-xs tracking-[0.16em] text-muted">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-accent">
                HOME
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href="/topics" className="hover:text-accent">
                TOPICS
              </Link>
            </li>
          </ol>
        </nav>
        <Eyebrow className="mt-10">TOPIC</Eyebrow>
        <h1 className="mt-4 text-5xl leading-[0.95] font-extrabold tracking-[-0.045em] sm:text-7xl">
          {topic.name}, <span className="text-accent">explained.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-xl leading-relaxed text-soft">{describe(topic)}</p>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} showType />
          ))}
        </div>
      </Container>
    </>
  );
}
