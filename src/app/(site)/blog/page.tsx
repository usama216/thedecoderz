import { PostListing } from "@/components/posts/post-listing";
import { pageMetadata } from "@/lib/seo/metadata";

const intro =
  "In-depth explainers on anything worth understanding — politics, money, technology, science, health, history and everyday life. Written to be understood.";

export const metadata = pageMetadata({
  title: "Blog — In-Depth Explainers on Everything",
  description: intro,
  path: "/blog",
});

export default function BlogPage() {
  return (
    <PostListing
      type="blog"
      eyebrow="BLOG"
      plainTitle="Blog"
      title={
        <>
          Go <span className="text-accent">deeper.</span>
        </>
      }
      intro={intro}
    />
  );
}
