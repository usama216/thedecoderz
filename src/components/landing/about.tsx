import { Container, Eyebrow } from "@/components/ui/primitives";

/**
 * Plain-language "who we are" block. Search engines (and new visitors) learn
 * what the site covers from this text, so it names the topics in full words.
 */
export function About() {
  return (
    <section id="about" className="scroll-mt-20 border-t border-line py-20 sm:py-28">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <div>
          <Eyebrow>ABOUT US</Eyebrow>
          <h2 className="mt-4 text-4xl leading-[0.95] font-extrabold tracking-[-0.04em] sm:text-6xl">
            What is <span className="text-accent">The Decoderz?</span>
          </h2>
        </div>
        <div className="space-y-5 text-lg leading-relaxed text-soft">
          <p>
            <strong className="text-paper">The Decoderz</strong> is an explainer platform from Pakistan.
            We take the <strong className="text-paper">news</strong> and the questions people are asking
            — about politics, the world, money, technology, science, health and everyday life — and
            explain them in <strong className="text-paper">clear, simple English</strong>.
          </p>
          <p>
            No jargon and no noise: what happened, why it matters and what it means for you. Every
            story is checked against its sources, and when something goes viral we check that too.
          </p>
        </div>
      </Container>
    </section>
  );
}
