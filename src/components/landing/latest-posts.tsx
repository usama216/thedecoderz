import Link from "next/link";
import { PostCard } from "@/components/posts/post-card";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { listPublishedPosts } from "@/lib/posts/queries";

/** Latest published stories on the home page. Hidden until the first post is live. */
export async function LatestPosts() {
  const posts = await listPublishedPosts({ limit: 6 });
  if (posts.length === 0) return null;

  return (
    <section id="latest" className="scroll-mt-20 border-t border-line py-20 sm:py-28">
      <Container>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 sm:mb-14">
          <div>
            <Eyebrow>JUST DECODED</Eyebrow>
            <h2 className="mt-4 text-4xl leading-[0.95] font-extrabold tracking-[-0.04em] sm:text-6xl">
              Latest <span className="text-accent">stories.</span>
            </h2>
          </div>
          <div className="flex gap-3">
            <Link href="/news" className="rounded-full px-5 py-2.5 font-bold ring-1 ring-line transition-colors hover:text-accent hover:ring-accent">
              All news →
            </Link>
            <Link href="/blog" className="rounded-full px-5 py-2.5 font-bold ring-1 ring-line transition-colors hover:text-accent hover:ring-accent">
              All blogs →
            </Link>
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} showType />
          ))}
        </div>
      </Container>
    </section>
  );
}
