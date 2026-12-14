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
            <strong className="text-paper">The Decoderz</strong> is a Pakistani news and explainer
            platform. We break down <strong className="text-paper">Pakistan news</strong> — politics, the
            economy, the IMF, petrol and electricity prices — and{" "}
            <strong className="text-paper">world news</strong> in clear, simple English, so you know
            what actually happened and how it affects you.
          </p>
          <p>
            We also test and review <strong className="text-paper">tech news and AI tools</strong>, and
            soon you will find <strong className="text-paper">study abroad</strong> guides,{" "}
            <strong className="text-paper">scholarships</strong> and{" "}
            <strong className="text-paper">jobs in Pakistan</strong> and abroad here too — all on one
            platform.
          </p>
        </div>
      </Container>
    </section>
  );
}
