import Link from "next/link";
import { ContentPage } from "@/components/layout/content-page";
import { siteConfig, socialLinks } from "@/config/site";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "The Decoderz is an explainer platform from Pakistan. We explain the news and everything behind it — politics, the world, money, tech, science and life — in plain English.",
  path: "/about",
});

export default function AboutPage() {
  const live = socialLinks.filter((s) => s.href);

  return (
    <ContentPage
      eyebrow="ABOUT US"
      title={
        <>
          The story <span className="text-accent">behind</span> the headline.
        </>
      }
      crumb="About"
      path="/about"
      intro={`${siteConfig.name} is an explainer platform from Pakistan. We take the news, and the questions everyone is asking, and explain them in plain English.`}
    >
      <h2>Why we exist</h2>
      <p>
        Most news tells you <em>what</em> happened. Very little tells you <em>why</em> it happened or
        what it means for your wallet, your job or your future. Headlines move fast, viral claims move
        faster, and the full picture often gets lost. The Decoderz exists to slow down, check the facts
        and give you that full picture.
      </p>

      <h2>What we cover</h2>
      <p>
        Anything worth understanding. We explain the news as it happens and the bigger questions behind
        it, across every subject people talk about:
      </p>
      <ul>
        <li>
          <strong>News &amp; politics</strong> — what was decided, by whom, and what changes next.
        </li>
        <li>
          <strong>The world</strong> — global events and how they connect to everyday life.
        </li>
        <li>
          <strong>Money &amp; business</strong> — prices, markets and personal finance without jargon.
        </li>
        <li>
          <strong>Tech &amp; AI</strong> — new tools and ideas, and whether they are worth your time.
        </li>
        <li>
          <strong>Science, health &amp; history</strong> — evidence and background, explained from the
          ground up.
        </li>
        <li>
          <strong>Life &amp; culture</strong> — trends, education, careers and the questions everyone
          asks.
        </li>
      </ul>
      <p>
        Coming next: video explainers, study abroad guides and a job portal.
      </p>

      <h2>How we work</h2>
      <p>
        We work from official data, reports and statements, show our sources, keep facts separate from
        opinions and correct our mistakes openly. Read our full{" "}
        <Link href="/editorial-policy">editorial policy</Link>.
      </p>

      <h2>Follow us</h2>
      <p>
        Our explainers start on social media first.{" "}
        {live.map((s, i) => (
          <span key={s.label}>
            {i > 0 && (i === live.length - 1 ? " and " : ", ")}
            <a href={s.href} target="_blank" rel="noopener noreferrer me">
              {s.label}
            </a>
          </span>
        ))}
        {live.length > 0 && " are live now."} Questions or story tips? <Link href="/contact">Contact us</Link>.
      </p>
    </ContentPage>
  );
}
