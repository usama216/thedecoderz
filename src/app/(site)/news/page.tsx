import { PostListing } from "@/components/posts/post-listing";
import { pageMetadata } from "@/lib/seo/metadata";

const intro =
  "The latest news from Pakistan and the world, explained in plain English — what happened, why it matters and what it means for you.";

export const metadata = pageMetadata({
  title: "News — Pakistan & World News Explained",
  description: intro,
  path: "/news",
});

export default function NewsPage() {
  return (
    <PostListing
      type="news"
      eyebrow="NEWS"
      plainTitle="News"
      title={
        <>
          The news, <span className="text-accent">decoded.</span>
        </>
      }
      intro={intro}
    />
  );
}
