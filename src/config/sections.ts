/**
 * The platform's content sections. This one list drives the "What's coming"
 * block on the landing page now, and the site navigation later.
 *
 * To launch a section: build its route under src/app/(site)/<slug>/, then
 * set status to "live". Add new sections here as the plan grows.
 */
export type SectionStatus = "live" | "coming-soon";

export type PlatformSection = {
  slug: string;
  title: string;
  description: string;
  status: SectionStatus;
};

export const platformSections: PlatformSection[] = [
  {
    slug: "news",
    title: "News",
    description:
      "The day's most important stories, in plain English — the full story, not just the headline.",
    status: "live",
  },
  {
    slug: "blog",
    title: "Blog",
    description:
      "In-depth explainers that make anything — from politics and money to science and tech — easy to understand.",
    status: "live",
  },
  {
    slug: "study-abroad",
    title: "Study Abroad",
    description:
      "Scholarships, visas and universities — a step-by-step guide to studying abroad from Pakistan.",
    status: "coming-soon",
  },
  {
    slug: "jobs",
    title: "Job Portal",
    description: "Jobs in Pakistan and abroad, in one place — current and checked before they are posted.",
    status: "coming-soon",
  },
  {
    slug: "tech-tools",
    title: "Tech Tools",
    description: "Tools and apps that actually save you time, tested before we recommend them.",
    status: "coming-soon",
  },
  {
    slug: "videos",
    title: "Videos",
    description: "Explainers, Myth vs Fact and The File series — in short, watchable videos.",
    status: "coming-soon",
  },
];
