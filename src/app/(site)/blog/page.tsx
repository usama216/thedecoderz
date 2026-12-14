import { PostListing } from "@/components/posts/post-listing";
import { pageMetadata } from "@/lib/seo/metadata";

const intro =
  "Long-form explainers on Pakistan's economy, politics, technology, AI tools and studying abroad — written to be understood.";

export const metadata = pageMetadata({
  title: "Blog — Explainers on Pakistan, Tech & Study Abroad",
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
