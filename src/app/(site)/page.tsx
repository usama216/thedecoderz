import { About } from "@/components/landing/about";
import { Faq, faqs } from "@/components/landing/faq";
import { FollowCta } from "@/components/landing/follow-cta";
import { Formats } from "@/components/landing/formats";
import { Hero } from "@/components/landing/hero";
import { LatestPosts } from "@/components/landing/latest-posts";
import { Pillars } from "@/components/landing/pillars";
import { PlatformRoadmap } from "@/components/landing/platform-roadmap";
import { Questions } from "@/components/landing/questions";
import { Standards } from "@/components/landing/standards";
import { JsonLd, faqSchema, siteSchema } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({ path: "/" });

export default function HomePage() {
  return (
    <>
      <JsonLd data={siteSchema()} />
      <JsonLd data={faqSchema(faqs)} />
      <Hero />
      <LatestPosts />
      <Pillars />
      <Questions />
      <Formats />
      <About />
      <Standards />
      <PlatformRoadmap />
      <Faq />
      <FollowCta />
    </>
  );
}
