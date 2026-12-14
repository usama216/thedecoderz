import Link from "next/link";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { platformSections } from "@/config/sections";

export function PlatformRoadmap() {
  return (
    <section id="platform" className="scroll-mt-20 border-t border-line py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow="WHAT'S COMING TO THE PLATFORM">
          More than a channel. <span className="text-accent">A full platform.</span>
        </SectionHeading>

        <ul className="grid gap-px overflow-hidden rounded-3xl bg-line ring-1 ring-line sm:grid-cols-2 lg:grid-cols-3">
          {platformSections.map((section, i) => {
            const live = section.status === "live";
            const inner = (
              <>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-sm text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-[11px] tracking-[0.16em] ${
                      live ? "bg-pakistan text-ink" : "text-accent ring-1 ring-accent/50 ring-inset"
                    }`}
                  >
                    {live ? "LIVE" : "COMING SOON"}
                  </span>
                </div>
                <h3 className="mt-8 text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl">{section.title}</h3>
                <p className="mt-3 leading-relaxed text-soft">{section.description}</p>
              </>
            );
            return (
              <li key={section.slug} className="bg-ink">
                {live ? (
                  <Link href={`/${section.slug}`} className="block h-full p-7 transition-colors hover:bg-surface sm:p-8">
                    {inner}
                  </Link>
                ) : (
                  <div className="h-full p-7 sm:p-8">{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
