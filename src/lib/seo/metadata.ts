import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

type PageMetadataInput = {
  /** Page title without the brand; the layout adds " · The Decoderz". Omit for the home page. */
  title?: string;
  description?: string;
  /** Path of this page, e.g. "/blog/imf-program-explained". Becomes its canonical URL. */
  path: string;
  /** "article" for posts, "website" for everything else. */
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  noIndex?: boolean;
  /** Share image. Defaults to the site-wide card from app/opengraph-image.tsx. */
  image?: { url: string; width?: number; height?: number; alt?: string };
};

const defaultImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${siteConfig.name} — ${siteConfig.tagline}`,
};

/**
 * Use in every page's `metadata` / `generateMetadata` so each page gets its own
 * canonical URL and share-card text:
 *
 *   export const metadata = pageMetadata({ title: "Blog", path: "/blog" });
 */
export function pageMetadata({
  title,
  description = siteConfig.description,
  path,
  type = "website",
  publishedTime,
  modifiedTime,
  noIndex,
  image = defaultImage,
}: PageMetadataInput): Metadata {
  const shareTitle = title ? `${title} · ${siteConfig.name}` : `${siteConfig.name} — ${siteConfig.tagline}`;

  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: "en_PK",
      url: path,
      siteName: siteConfig.name,
      title: shareTitle,
      description,
      images: [image],
      ...(type === "article" ? { publishedTime, modifiedTime } : {}),
    },
    twitter: { card: "summary_large_image", title: shareTitle, description, images: [image.url] },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}
