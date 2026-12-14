import { LensMark } from "@/components/brand/lens-mark";
import { ButtonLink, Container, Eyebrow } from "@/components/ui/primitives";
import { siteConfig } from "@/config/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Big faded lens, as on the posts */}
      <LensMark
        frame="var(--color-ghost)"
        lens="var(--color-ghost)"
        glint={false}
        className="pointer-events-none absolute top-10 -right-40 h-[560px] w-auto sm:-right-24 sm:h-[720px] lg:right-[-60px]"
      />

      <Container className="relative pt-20 pb-24 sm:pt-28 sm:pb-32">
        <Eyebrow>{siteConfig.pillarsLine}</Eyebrow>

        <h1 className="mt-6 max-w-4xl text-[3.4rem] leading-[0.92] font-extrabold tracking-[-0.045em] sm:text-8xl lg:text-[7.5rem]">
          The story <span className="text-accent">behind</span> the headline.
        </h1>

        <p className="mt-8 max-w-xl text-lg leading-relaxed text-soft sm:text-xl">
          Pakistan, global and tech news, explained in plain English. We go past the headline to tell
          you what happened, why it matters and what it means for you.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <ButtonLink href="/#follow">Follow us</ButtonLink>
          <ButtonLink href="/#platform" variant="ghost">
            What&apos;s coming →
          </ButtonLink>
        </div>

        <p className="mt-16 inline-flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-muted">
          <span className="relative flex size-2.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex size-2.5 rounded-full bg-accent" />
          </span>
          FIRST EPISODE · IN THE EDIT ROOM
        </p>
      </Container>
    </section>
  );
}
