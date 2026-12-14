import Link from "next/link";
import type { ReactNode } from "react";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { JsonLd, breadcrumbSchema } from "@/lib/seo/json-ld";

type ContentPageProps = {
  eyebrow: string;
  title: ReactNode;
  /** Plain-text title for the breadcrumb trail. */
  crumb: string;
  path: string;
  intro?: ReactNode;
  updated?: string;
  children: ReactNode;
};

/**
 * Layout for text pages (about, policies, contact, later: guides).
 * Adds a visible breadcrumb and the matching BreadcrumbList schema.
 */
export function ContentPage({ eyebrow, title, crumb, path, intro, updated, children }: ContentPageProps) {
  return (
    <article>
      <JsonLd data={breadcrumbSchema([{ name: crumb, path }])} />
      <Container className="max-w-4xl pt-14 pb-24 sm:pt-20 sm:pb-32">
        <nav aria-label="Breadcrumb" className="mb-10 font-mono text-xs tracking-[0.16em] text-muted">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="transition-colors hover:text-accent">
                HOME
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page" className="text-paper">
              {crumb.toUpperCase()}
            </li>
          </ol>
        </nav>

        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-4 text-5xl leading-[0.95] font-extrabold tracking-[-0.045em] text-balance sm:text-7xl">
          {title}
        </h1>
        {intro && <p className="mt-8 text-xl leading-relaxed text-soft">{intro}</p>}
        {updated && <p className="mt-6 font-mono text-xs tracking-[0.16em] text-muted">LAST UPDATED · {updated}</p>}

        <div className="mt-14 space-y-6 border-t border-line pt-12 text-lg leading-relaxed text-soft [&_a]:font-semibold [&_a]:text-accent [&_a]:underline-offset-4 hover:[&_a]:underline [&_h2]:pt-6 [&_h2]:text-3xl [&_h2]:font-extrabold [&_h2]:tracking-[-0.03em] [&_h2]:text-paper [&_li]:pl-1 [&_strong]:text-paper [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ul]:marker:text-accent">
          {children}
        </div>
      </Container>
    </article>
  );
}
