import { ButtonLink, Container, SectionHeading } from "@/components/ui/primitives";

/**
 * What the site covers, in plain words — readers and search engines both learn
 * the site's scope from this block. Kept broad on purpose: we explain anything
 * people are asking about, not one beat.
 */
const topics = [
  { title: "News & Politics", body: "What happened, who decided it and what changes next." },
  { title: "World", body: "Global events and how they reach your city, your job and your wallet." },
  { title: "Money & Business", body: "Prices, markets, companies and personal finance, without the jargon." },
  { title: "Tech & AI", body: "New tools, apps and ideas — what they do and whether you need them." },
  { title: "Science", body: "Discoveries, space and the natural world, explained from the ground up." },
  { title: "Health", body: "What the evidence actually says, so you can separate fact from forward." },
  { title: "History", body: "The background that makes today's headlines make sense." },
  { title: "Life & Culture", body: "Trends, education, careers and the everyday questions everyone asks." },
];

const accents = ["text-pakistan", "text-global", "text-tech"];

export function Topics() {
  return (
    <section id="topics" className="scroll-mt-20 py-20 sm:py-28">
      <Container>
        <SectionHeading eyebrow="WHAT WE DECODE">
          If it matters, <span className="text-accent">we explain it.</span>
        </SectionHeading>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {topics.map((topic, i) => (
            <li
              key={topic.title}
              className="rounded-3xl bg-surface p-6 ring-1 ring-line ring-inset transition-transform duration-300 hover:-translate-y-1 sm:p-7"
            >
              <p className={`font-mono text-sm ${accents[i % accents.length]}`}>{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 text-2xl font-extrabold tracking-[-0.03em]">{topic.title}</h3>
              <p className="mt-2 leading-relaxed text-soft">{topic.body}</p>
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <ButtonLink href="/topics" variant="ghost">
            Browse all topics →
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
