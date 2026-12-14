import { Container, Eyebrow } from "@/components/ui/primitives";
import { JsonLd, breadcrumbSchema, collectionSchema } from "@/lib/seo/json-ld";
import { listPublishedPosts } from "@/lib/posts/queries";
import { postPath, type PostTypeValue } from "@/lib/posts/shared";
import { PostCard } from "./post-card";

type PostListingProps = {
  type: PostTypeValue;
  eyebrow: string;
  title: React.ReactNode;
  plainTitle: string;
  intro: string;
};

/** Index page for one content type (/news, /blog). */
export async function PostListing({ type, eyebrow, title, plainTitle, intro }: PostListingProps) {
  const posts = await listPublishedPosts({ type, limit: 60 });

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: plainTitle, path: `/${type}` }])} />
      <JsonLd
        data={collectionSchema({
          name: plainTitle,
          description: intro,
          path: `/${type}`,
          items: posts.map((p) => ({ name: p.title, path: postPath(p.type, p.slug) })),
        })}
      />
      <Container className="pt-16 pb-24 sm:pt-24 sm:pb-32">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-4 text-5xl leading-[0.95] font-extrabold tracking-[-0.045em] sm:text-7xl">{title}</h1>
        <p className="mt-6 max-w-2xl text-xl leading-relaxed text-soft">{intro}</p>

        {posts.length > 0 ? (
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="mt-14 rounded-3xl bg-surface p-10 text-center ring-1 ring-line ring-inset">
            <p className="text-2xl font-extrabold tracking-[-0.03em]">The first stories are on their way.</p>
            <p className="mt-3 text-soft">Follow us so you don&apos;t miss them.</p>
          </div>
        )}
      </Container>
    </>
  );
}
