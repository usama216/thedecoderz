import { LensMark } from "@/components/brand/lens-mark";
import { Container } from "@/components/ui/primitives";
import { socialLinks } from "@/config/site";

export function FollowCta() {
  return (
    <section id="follow" className="scroll-mt-20 pb-24 sm:pb-32">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] bg-accent px-7 py-14 text-ink sm:px-14 sm:py-20">
          <LensMark
            frame="var(--color-accent-deep)"
            lens="var(--color-accent-deep)"
            glint={false}
            className="pointer-events-none absolute -right-16 -bottom-24 h-[420px] w-auto opacity-60"
          />
          <div className="relative max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-[0.2em]">FOLLOW THE DECODERZ</p>
            <h2 className="mt-4 text-5xl leading-[0.95] font-extrabold tracking-[-0.045em] sm:text-7xl">
              Never miss the full story.
            </h2>
            <p className="mt-6 text-lg leading-relaxed font-medium text-ink/80 sm:text-xl">
              Short explainers, Myth vs Fact and the stories behind the headlines — every week, wherever you scroll.
            </p>

            <ul className="mt-10 flex flex-wrap gap-3">
              {socialLinks.map((social) =>
                social.href ? (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex rounded-full bg-ink px-5 py-3 font-bold text-paper transition-colors hover:bg-paper hover:text-ink"
                    >
                      {social.label}
                    </a>
                  </li>
                ) : (
                  <li
                    key={social.label}
                    className="inline-flex items-center gap-2 rounded-full px-5 py-3 font-bold ring-2 ring-ink/25 ring-inset"
                  >
                    {social.label}
                    <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-ink">SOON</span>
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
