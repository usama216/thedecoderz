import { notFound } from "next/navigation";
import { PostArticle } from "@/components/posts/post-article";
import { getPublishedPost } from "@/lib/posts/queries";
import { PLACEHOLDER_SLUG, postMetadata, staticParamsFor } from "@/lib/posts/route-helpers";

export const generateStaticParams = () => staticParamsFor("blog");

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  return postMetadata("blog", slug);
}

export default async function Page({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = slug === PLACEHOLDER_SLUG ? null : await getPublishedPost("blog", slug);
  if (!post) notFound();
  return <PostArticle post={post} />;
}
