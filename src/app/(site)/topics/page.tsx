import Link from "next/link";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { listTopics } from "@/lib/posts/queries";
import { JsonLd, breadcrumbSchema, collectionSchema } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

const intro =
  "Every subject we explain, in one place — pick a topic to see all of our news and explainers on it.";

export const metadata = pageMetadata({
  title: "Topics — Everything We Explain",
  description: intro,
  path: "/topics",
});

export default async function TopicsPage() {
  const topics = await listTopics();

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Topics", path: "/topics" }])} />
      <JsonLd
        data={collectionSchema({
          name: "Topics",
          description: intro,
          path: "/topics",
          items: topics.map((t) => ({ name: t.name, path: `/topics/${t.slug}` })),
        })}
      />
      <Container className="pt-16 pb-24 sm:pt-24 sm:pb-32">
        <Eyebrow>TOPICS</Eyebrow>
        <h1 className="mt-4 text-5xl leading-[0.95] font-extrabold tracking-[-0.045em] sm:text-7xl">
          Everything, <span className="text-accent">explained.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-xl leading-relaxed text-soft">{intro}</p>

        {topics.length > 0 ? (
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {topics.map((topic) => (
              <li key={topic.slug}>
                <Link
                  href={`/topics/${topic.slug}`}
                  className="group flex h-full flex-col rounded-3xl bg-surface p-7 ring-1 ring-line ring-inset transition-transform duration-300 hover:-translate-y-1 hover:ring-accent"
                >
                  <h2 className="text-2xl font-extrabold tracking-[-0.03em] group-hover:text-accent">{topic.name}</h2>
                  {topic.description && <p className="mt-2 leading-relaxed text-soft">{topic.description}</p>}
                  <p className="mt-auto pt-5 font-mono text-xs tracking-[0.14em] text-muted">
                    {topic.count} {topic.count === 1 ? "STORY" : "STORIES"} →
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-14 rounded-3xl bg-surface p-10 text-center ring-1 ring-line ring-inset">
            <p className="text-2xl font-extrabold tracking-[-0.03em]">Topics appear here as we publish.</p>
            <p className="mt-3 text-soft">
              Meanwhile, read the latest <Link href="/news" className="text-accent hover:underline">news</Link> and{" "}
              <Link href="/blog" className="text-accent hover:underline">explainers</Link>.
            </p>
          </div>
        )}
      </Container>
    </>
  );
}
