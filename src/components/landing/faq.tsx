import { Container, SectionHeading } from "@/components/ui/primitives";

export const faqs = [
  {
    q: "What is The Decoderz?",
    a: "The Decoderz is an explainer platform. We take the news and the questions people are asking and explain them in plain English — what happened, why it matters and what it means for you.",
  },
  {
    q: "What topics do you cover?",
    a: "Anything worth understanding: news and politics, world events, money and business, technology and AI, science, health, history and everyday life. If people are asking about it, we explain it.",
  },
  {
    q: "Is The Decoderz only about Pakistan?",
    a: "No. We are based in Pakistan and explain local stories in depth, but we cover the whole world — and always show how a story connects to your life, wherever you are.",
  },
  {
    q: "Where can I find your content?",
    a: "Read our News and Blog sections here, and follow us on Instagram and Facebook for short explainers and Myth vs Fact posts. Video explainers, study abroad guides and a job portal are on the way.",
  },
  {
    q: "How do you make sure your content is accurate?",
    a: "We work from official data, reports and statements, link to our sources, keep facts separate from opinions and publish corrections openly when we get something wrong.",
  },
  {
    q: "Can I suggest a topic for you to explain?",
    a: "Yes, please do. Send us a message on Instagram or Facebook, or email us through the contact page — many of our explainers start with a reader's question.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 border-t border-line py-20 sm:py-28">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <SectionHeading eyebrow="FAQ">
          Questions, <span className="text-accent">answered.</span>
        </SectionHeading>

        <div className="divide-y divide-line border-y border-line">
          {faqs.map((item) => (
            <details key={item.q} className="group py-6">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-xl font-bold tracking-[-0.02em] sm:text-2xl [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  aria-hidden
                  className="mt-1 flex size-8 flex-none items-center justify-center rounded-full text-accent ring-1 ring-line transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-4 max-w-2xl leading-relaxed text-soft">{item.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
