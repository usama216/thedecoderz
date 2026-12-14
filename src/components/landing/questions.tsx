import { Container, Eyebrow } from "@/components/ui/primitives";

const questions = [
  "What actually happened?",
  "Is this viral story true?",
  "Why does this keep happening?",
  "How does it really work?",
  "What does this mean for me?",
  "Who decided this, and why?",
  "Will AI change my job?",
  "What is everyone talking about?",
];

export function Questions() {
  return (
    <section className="border-y border-line bg-surface/40 py-20 sm:py-28">
      <Container>
        <Eyebrow>EVERYONE HAS QUESTIONS</Eyebrow>
        <h2 className="mt-4 text-4xl leading-[0.95] font-extrabold tracking-[-0.04em] sm:text-6xl">
          Who has the <span className="text-accent">answers?</span>
        </h2>
        <ul className="mt-10 flex flex-wrap gap-3 sm:gap-4">
          {questions.map((q, i) => (
            <li
              key={q}
              className={`rounded-full px-5 py-3 text-lg font-bold tracking-[-0.02em] ring-1 ring-inset sm:px-6 sm:text-2xl ${
                i === 0
                  ? "bg-accent text-ink ring-accent"
                  : "text-paper ring-line transition-colors hover:ring-accent"
              }`}
            >
              {q}
            </li>
          ))}
        </ul>
        <p className="mt-12 max-w-2xl text-2xl font-extrabold leading-tight tracking-[-0.03em] sm:text-4xl">
          Every story has a hidden half. <span className="text-accent">We open it up.</span>
        </p>
      </Container>
    </section>
  );
}
