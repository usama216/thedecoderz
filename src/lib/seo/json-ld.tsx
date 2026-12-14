import { siteConfig, socialLinks } from "@/config/site";

/**
 * Renders schema.org structured data. `<` is escaped so that text coming from
 * the database later (post titles etc.) cannot break out of the script tag.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const organizationId = `${siteConfig.url}/#organization`;
export const websiteId = `${siteConfig.url}/#website`;

/** Organization + WebSite: tells Google who publishes the site and which profiles are ours. */
export function siteSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "NewsMediaOrganization",
        "@id": organizationId,
        name: siteConfig.name,
        alternateName: ["Decoderz", "thedecoderz"],
        url: siteConfig.url,
        logo: {
          "@type": "ImageObject",
          url: `${siteConfig.url}/logo.png`,
          width: 512,
          height: 512,
        },
        slogan: siteConfig.tagline,
        description: siteConfig.description,
        sameAs: socialLinks.filter((s) => s.href).map((s) => s.href),
        ...(siteConfig.contactEmail
          ? {
              email: siteConfig.contactEmail,
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "editorial",
                email: siteConfig.contactEmail,
                url: `${siteConfig.url}/contact`,
              },
            }
          : {}),
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteConfig.url,
        name: siteConfig.name,
        description: siteConfig.description,
        publisher: { "@id": organizationId },
      },
    ],
  };
}

/** FAQPage schema from the same question list the page shows (they must match). */
export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

/** BreadcrumbList: Home › ...items. Paths are site-relative ("/about"). */
export function breadcrumbSchema(items: { name: string; path: string }[]) {
  const trail = [{ name: "Home", path: "/" }, ...items];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.path === "/" ? siteConfig.url : `${siteConfig.url}${item.path}`,
    })),
  };
}
