import { Container, SectionHeading } from "@/components/ui/primitives";

const standards = [
  {
    title: "Sources, always",
    body: "Every explainer points to where the facts come from — official data, reports and statements — so you can check them yourself.",
  },
  {
    title: "Facts before opinions",
    body: "We keep what is confirmed separate from what is claimed, and we say clearly which is which.",
  },
  {
    title: "Plain English",
    body: "No jargon and no noise. If a 15-year-old can't follow it, we rewrite it.",
  },
  {
    title: "Open corrections",
    body: "If we get something wrong, we fix it and say so on the page — we never quietly edit it away.",
  },
];

/** Editorial standards: builds reader trust and is what search engines look for in a news site. */
export function Standards() {
  return (
    <section id="standards" className="scroll-mt-20 border-t border-line py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow="OUR STANDARDS">
          News you can <span className="text-accent">trust.</span>
        </SectionHeading>

        <ol className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
          {standards.map((item, i) => (
            <li key={item.title} className="flex gap-6 border-t border-line pt-6">
              <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-2xl font-extrabold tracking-[-0.03em]">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-soft">{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
