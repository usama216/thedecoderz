import type { Metadata } from "next";
import { LensMark } from "@/components/brand/lens-mark";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ButtonLink, Container, Eyebrow } from "@/components/ui/primitives";

// Next.js adds <meta name="robots" content="noindex"> to 404 responses itself.
export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="relative flex-1 overflow-hidden">
        <LensMark
          frame="var(--color-ghost)"
          lens="var(--color-ghost)"
          glint={false}
          className="pointer-events-none absolute top-6 -right-32 h-[520px] w-auto"
        />
        <Container className="relative py-28 sm:py-40">
          <Eyebrow>ERROR · 404</Eyebrow>
          <h1 className="mt-6 max-w-3xl text-5xl leading-[0.95] font-extrabold tracking-[-0.045em] sm:text-7xl">
            We couldn&apos;t <span className="text-accent">decode</span> this page.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-soft">
            The link may be broken, or the page may have moved. Head back home to find the latest
            explainers.
          </p>
          <div className="mt-10">
            <ButtonLink href="/">Back to home</ButtonLink>
          </div>
        </Container>
      </main>
      <SiteFooter />
    </>
  );
}
