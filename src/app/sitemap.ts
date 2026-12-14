import type { MetadataRoute } from "next";
import { platformSections } from "@/config/sections";
import { siteConfig, staticPages } from "@/config/site";
import { listSitemapPosts, listTopics } from "@/lib/posts/queries";
import { postPath } from "@/lib/posts/shared";

/**
 * Home + live sections + topics + static pages + every published post.
 * Cached and refreshed whenever a post is saved (POSTS_TAG).
 * Past ~40,000 posts, split it with generateSitemaps.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, topics] = await Promise.all([listSitemapPosts(), listTopics()]);

  const liveSections = platformSections
    .filter((section) => section.status === "live")
    .map((section) => ({
      url: `${siteConfig.url}/${section.slug}`,
      changeFrequency: "daily" as const,
      priority: 0.8,
    }));

  const pages = staticPages.map((page) => ({
    url: `${siteConfig.url}${page.href}`,
    changeFrequency: "monthly" as const,
    priority: 0.4,
  }));

  const topicPages = [
    { url: `${siteConfig.url}/topics`, changeFrequency: "weekly" as const, priority: 0.6 },
    ...topics.map((topic) => ({
      url: `${siteConfig.url}/topics/${topic.slug}`,
      lastModified: topic.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
  ];

  const articles = posts.map((post) => ({
    url: `${siteConfig.url}${postPath(post.type, post.slug)}`,
    lastModified: post.updatedAt,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [{ url: siteConfig.url, changeFrequency: "daily", priority: 1 }, ...liveSections, ...topicPages, ...articles, ...pages];
}
