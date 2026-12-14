import { Container, SectionHeading } from "@/components/ui/primitives";

export const faqs = [
  {
    q: "What is The Decoderz?",
    a: "The Decoderz is a Pakistani news and explainer platform. We cover Pakistan, global and tech news and explain each story in plain English — what happened, why it matters and what it means for you.",
  },
  {
    q: "What topics do you cover?",
    a: "Pakistani politics and the economy (including the IMF, inflation, petrol and electricity prices), world news and how it affects Pakistan, technology and AI tools, and soon study abroad guides, scholarships and jobs.",
  },
  {
    q: "When does the first episode come out?",
    a: "Our first episode is in the edit room now. Follow us on Instagram and Facebook and turn on notifications to see it the day it goes live.",
  },
  {
    q: "Will you post study abroad guides and job listings?",
    a: "Yes. Our News and Blog sections are live now, and study abroad guides, scholarships and a job portal for roles in Pakistan and abroad are on the way.",
  },
  {
    q: "How do you make sure your content is accurate?",
    a: "We work from official data, reports and statements, link to our sources, keep facts separate from opinions and publish corrections openly when we get something wrong.",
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
