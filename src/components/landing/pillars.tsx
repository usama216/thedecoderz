import { BoltIcon, GlobeIcon, PakistanIcon } from "@/components/brand/pillar-icons";
import { Container, SectionHeading } from "@/components/ui/primitives";

const pillars = [
  {
    n: "01",
    title: "The Pakistan lens",
    body: "Politics, the economy and the news that shapes your daily life.",
    Icon: PakistanIcon,
    color: "text-pakistan",
    ring: "ring-pakistan",
  },
  {
    n: "02",
    title: "The global lens",
    body: "What is happening around the world, and why it matters to Pakistan.",
    Icon: GlobeIcon,
    color: "text-global",
    ring: "ring-global",
  },
  {
    n: "03",
    title: "The tech lens",
    body: "New tools, AI and tech news you can actually use.",
    Icon: BoltIcon,
    color: "text-tech",
    ring: "ring-tech",
  },
];

export function Pillars() {
  return (
    <section id="perspectives" className="scroll-mt-20 py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow="WHAT WE DECODE">
          <span className="text-accent">3</span> Perspectives. <span className="text-accent">1</span>{" "}
          Platform.
        </SectionHeading>

        <div className="grid gap-5 md:grid-cols-3">
          {pillars.map(({ n, title, body, Icon, color, ring }) => (
            <article
              key={n}
              className="group rounded-3xl bg-surface p-7 ring-1 ring-line ring-inset transition-transform duration-300 hover:-translate-y-1 sm:p-8"
            >
              <div
                className={`flex size-16 items-center justify-center rounded-full bg-ink ring-2 ring-inset ${ring}`}
              >
                <Icon className={`size-9 ${color}`} />
              </div>
              <p className={`mt-7 font-mono text-sm ${color}`}>{n}</p>
              <h3 className="mt-2 text-2xl font-extrabold tracking-[-0.03em] sm:text-3xl">{title}</h3>
              <p className="mt-3 text-base leading-relaxed text-soft">{body}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
