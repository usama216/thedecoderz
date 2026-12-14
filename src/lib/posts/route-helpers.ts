import "server-only";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import { getPublishedPost, listPublishedSlugs } from "./queries";
import { postPath, type PostTypeValue } from "./shared";

/** With Cache Components a dynamic route must prerender at least one path. */
export const PLACEHOLDER_SLUG = "__placeholder__";

export async function staticParamsFor(type: PostTypeValue) {
  const slugs = await listPublishedSlugs(type);
  return slugs.length ? slugs.map((slug) => ({ slug })) : [{ slug: PLACEHOLDER_SLUG }];
}

export async function postMetadata(type: PostTypeValue, slug: string): Promise<Metadata> {
  if (slug === PLACEHOLDER_SLUG) return {};
  const post = await getPublishedPost(type, slug);
  if (!post) return {};

  return pageMetadata({
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    path: postPath(type, slug),
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
    image: post.coverImageUrl
      ? { url: post.coverImageUrl, alt: post.coverImageAlt ?? post.title }
      : undefined,
  });
}
