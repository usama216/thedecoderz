import { SEO_LIMITS, slugify, type Faq, type PostTypeValue, type Source } from "@/lib/posts/shared";

/** Live SEO checklist for the editor. Pure function: same input, same result. */

type Input = {
  type: PostTypeValue;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImageUrl: string;
  coverImageAlt: string;
  categoryId: string;
  seoTitle: string;
  seoDescription: string;
  focusKeyword: string;
  keyTakeaways: string[];
  faqs: Faq[];
  sources: Source[];
};

export type SeoCheck = { label: string; ok: boolean; tip: string };

const MIN_WORDS: Record<PostTypeValue, number> = { news: 300, blog: 800 };

const plain = (markdown: string) =>
  markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`~-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export function seoChecks(v: Input): SeoCheck[] {
  const keyword = v.focusKeyword.trim().toLowerCase();
  const title = (v.seoTitle || v.title).trim();
  const description = (v.seoDescription || v.excerpt).trim();
  const text = plain(v.content);
  const words = text ? text.split(" ").length : 0;
  const opening = text.split(" ").slice(0, 120).join(" ").toLowerCase();
  const h2Count = (v.content.match(/^##(?!#)\s+\S/gm) ?? []).length;
  const internalLink = /\]\((\/[a-z]|https?:\/\/(www\.)?thedecoderz\.com)/i.test(v.content);
  const externalLink = /\]\(https?:\/\/(?!(www\.)?thedecoderz\.com)/i.test(v.content);
  const keywordSlugParts = slugify(keyword).split("-").filter((part) => part.length > 2);
  const has = (haystack: string) => Boolean(keyword) && haystack.toLowerCase().includes(keyword);

  return [
    {
      label: "Focus keyword chosen",
      ok: Boolean(keyword),
      tip: "The phrase people would type into Google to find this post.",
    },
    { label: "Keyword in the title", ok: has(title), tip: "Put the keyword near the start of the title." },
    { label: "Keyword in the summary / meta description", ok: has(description), tip: "Use it once, naturally." },
    {
      label: "Keyword in the URL",
      ok: keywordSlugParts.length > 0 && keywordSlugParts.every((part) => v.slug.includes(part)),
      tip: "Edit the URL so it contains the keyword's words.",
    },
    { label: "Keyword in the opening paragraph", ok: has(opening), tip: "Mention it in the first two or three sentences." },
    {
      label: `Title length ${title.length}/${SEO_LIMITS.title}`,
      ok: title.length >= 30 && title.length <= SEO_LIMITS.title,
      tip: "Between 30 and 60 characters shows in full on Google.",
    },
    {
      label: `Description length ${description.length}/${SEO_LIMITS.description}`,
      ok: description.length >= 110 && description.length <= SEO_LIMITS.description,
      tip: "Between 110 and 160 characters.",
    },
    {
      label: `${words} words (aim for ${MIN_WORDS[v.type]}+)`,
      ok: words >= MIN_WORDS[v.type],
      tip: v.type === "news" ? "News: at least 300 words." : "Explainers rank better with 800+ words.",
    },
    { label: "At least 2 sub-headings (H2)", ok: h2Count >= 2, tip: "Use the H2 button for each part of the story." },
    { label: "Links to another Decoderz page", ok: internalLink, tip: "Link a related post, e.g. [read more](/blog/...)." },
    {
      label: "Sources listed",
      ok: v.sources.some((s) => s.title.trim() && s.url.trim()) || externalLink,
      tip: "Add your sources below the article — Google rewards trustworthy content.",
    },
    { label: "Cover image with alt text", ok: Boolean(v.coverImageUrl && v.coverImageAlt.trim()), tip: "Shown in Google, Discover and social shares." },
    { label: "Topic chosen", ok: Boolean(v.categoryId), tip: "The post then appears on its topic page." },
    {
      label: "3+ key takeaways",
      ok: v.keyTakeaways.filter((t) => t.trim()).length >= 3,
      tip: "Short points at the top help readers and featured snippets.",
    },
    {
      label: "2+ FAQs",
      ok: v.faqs.filter((f) => f.q.trim() && f.a.trim()).length >= 2,
      tip: "Answer the questions people search for.",
    },
  ];
}
