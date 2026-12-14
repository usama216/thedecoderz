import { Card, Container, SectionHeading } from "@/components/ui/primitives";

function Tag({ children, className = "" }: { children: string; className?: string }) {
  return (
    <span className={`inline-block rounded-full px-3 py-1 font-mono text-[11px] tracking-[0.18em] ${className}`}>
      {children}
    </span>
  );
}

export function Formats() {
  return (
    <section id="formats" className="scroll-mt-20 py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow="HOW WE DECODE">
          Complicated things, <span className="text-accent">made simple.</span>
        </SectionHeading>

        <div className="grid gap-5 lg:grid-cols-3">
          {/* Explained Simply */}
          <Card className="flex flex-col">
            <Tag className="self-start bg-accent text-ink">EXPLAINED SIMPLY</Tag>
            <h3 className="mt-6 text-3xl font-extrabold tracking-[-0.03em]">
              How does a message reach your phone?
            </h3>
            <ol className="mt-6 space-y-3">
              {[
                "You tap send",
                "It travels to the nearest tower",
                "Undersea cables carry it across the world",
                "It lands in under a second",
              ].map((step, i) => (
                <li key={step} className="flex gap-4 text-soft">
                  <span className="font-mono text-sm text-accent">0{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
            <p className="mt-auto pt-6 text-sm text-muted">Anything complicated, in a few plain steps.</p>
          </Card>

          {/* Myth vs Fact */}
          <Card className="flex flex-col">
            <Tag className="self-start bg-paper text-ink">MYTH vs FACT</Tag>
            <div className="mt-6 rounded-2xl bg-ink p-5 ring-1 ring-line ring-inset">
              <p className="font-mono text-xs tracking-[0.18em] text-accent">MYTH</p>
              <p className="mt-2 text-lg leading-snug font-bold text-paper/70 line-through decoration-accent decoration-2">
                “Charging your phone overnight ruins the battery.”
              </p>
            </div>
            <div className="mt-3 rounded-2xl bg-ink p-5 ring-1 ring-pakistan/60 ring-inset">
              <p className="font-mono text-xs tracking-[0.18em] text-pakistan">FACT</p>
              <p className="mt-2 text-lg leading-snug font-bold">
                Modern phones stop charging at 100% on their own. Heat is the real enemy.
              </p>
            </div>
            <p className="mt-auto pt-6 text-sm text-muted">The viral claim, checked against the facts.</p>
          </Card>

          {/* The File */}
          <Card className="flex flex-col">
            <Tag className="self-start text-muted ring-1 ring-muted">THE FILE · 01</Tag>
            <h3 className="mt-6 text-3xl font-extrabold tracking-[-0.03em]">Half the story.</h3>
            <div className="mt-6 space-y-3 text-soft">
              <p>
                The decision has been made. But who{" "}
                <span className="inline-block h-4 w-24 translate-y-0.5 rounded-sm bg-paper" aria-hidden />{" "}
                and why?
              </p>
              <p className="flex flex-wrap gap-2" aria-hidden>
                <span className="inline-block h-4 w-32 rounded-sm bg-paper" />
                <span className="inline-block h-4 w-16 rounded-sm bg-paper" />
                <span className="inline-block h-4 w-40 rounded-sm bg-paper" />
              </p>
              <p>
                Every story has a hidden half.{" "}
                <span className="font-bold text-accent">We open it up.</span>
              </p>
            </div>
            <p className="mt-auto pt-6 text-sm text-muted">What the headline leaves out.</p>
          </Card>
        </div>
      </Container>
    </section>
  );
}
