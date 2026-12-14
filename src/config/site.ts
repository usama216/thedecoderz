/**
 * Site-wide settings. Everything brand- or link-related lives here so that
 * pages never hard-code it.
 */
/**
 * The public URL every canonical link, sitemap entry and share image uses.
 * 1. NEXT_PUBLIC_SITE_URL, if set (set it to the Hostinger domain in Vercel).
 * 2. Otherwise Vercel's production domain, which Vercel provides itself.
 * 3. Otherwise localhost, for local development.
 */
function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const siteConfig = {
  name: "The Decoderz",
  tagline: "The story behind the headline",
  /** <title> of the home page: brand + what people search for. Keep it under ~60 characters. */
  homeTitle: "The Decoderz — Pakistan, Global & Tech News, Explained Simply",
  /** Meta description: keep it under ~160 characters. */
  description:
    "Pakistan, global and tech news explained simply. Clear explainers on politics, the economy, the IMF, AI tools, study abroad and jobs — beyond the headline.",
  keywords: [
    "The Decoderz",
    "Pakistan news",
    "Pakistan news in English",
    "Pakistan news explained",
    "Pakistan current affairs",
    "Pakistan economy",
    "IMF Pakistan",
    "world news explained",
    "tech news Pakistan",
    "AI tools",
    "study abroad from Pakistan",
    "scholarships for Pakistani students",
    "jobs in Pakistan",
  ],
  pillarsLine: "PAKISTAN · GLOBAL · TECH",
  url: resolveSiteUrl(),
  /**
   * Public contact address, e.g. contact@thedecoderz.com (Hostinger email).
   * Leave empty until it exists: the contact page then points to social DMs only.
   */
  contactEmail: "contact@thedecoderz.com",
} as const;

export type SocialLink = {
  label: string;
  /** Leave empty until the account exists; the UI then shows it as "soon". */
  href: string;
};

// Add each remaining profile URL as the account goes live.
export const socialLinks: SocialLink[] = [
  { label: "Instagram", href: "https://www.instagram.com/thedecoderz/" },
  { label: "Facebook", href: "https://www.facebook.com/thedecoderz03/" },
  { label: "YouTube", href: "" },
  { label: "TikTok", href: "" },
  { label: "X", href: "" },
];

export const navLinks = [
  { label: "Perspectives", href: "/#perspectives" },
  { label: "Formats", href: "/#formats" },
  { label: "About", href: "/about" },
  { label: "Platform", href: "/#platform" },
  { label: "FAQ", href: "/#faq" },
] as const;

/**
 * Standalone pages. Listed in the footer and in sitemap.xml.
 * Add every new static page here.
 */
export const staticPages = [
  { label: "About us", href: "/about" },
  { label: "Editorial policy", href: "/editorial-policy" },
  { label: "Privacy policy", href: "/privacy-policy" },
  { label: "Contact", href: "/contact" },
] as const;
