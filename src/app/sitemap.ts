import type { MetadataRoute } from "next";
import { platformSections } from "@/config/sections";
import { siteConfig, staticPages } from "@/config/site";

/**
 * Home + every section marked "live" in config/sections.ts.
 * Phase 1: also add each published post here (from the database), with its
 * updated_at as lastModified. Once posts pass a few thousand, split this
 * with generateSitemaps and add a separate Google News sitemap.
 */
export default function sitemap(): MetadataRoute.Sitemap {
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
    priority: 0.5,
  }));

  return [{ url: siteConfig.url, changeFrequency: "daily", priority: 1 }, ...liveSections, ...pages];
}
