import Link from "next/link";
import { ContentPage } from "@/components/layout/content-page";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "Editorial Policy",
  description:
    "How The Decoderz sources, checks, writes and corrects its news explainers — our standards for accuracy, fairness and transparency.",
  path: "/editorial-policy",
});

export default function EditorialPolicyPage() {
  return (
    <ContentPage
      eyebrow="OUR STANDARDS"
      title={
        <>
          Editorial <span className="text-accent">policy.</span>
        </>
      }
      crumb="Editorial policy"
      path="/editorial-policy"
      updated="14 DECEMBER 2026"
      intro="Our readers trust us to explain the news accurately. These are the rules we follow for everything we publish."
    >
      <h2>1. Accuracy and sources</h2>
      <p>
        We base our explainers on primary sources wherever possible: official data, government and
        central bank releases, court documents, international institutions and on-the-record
        statements. When we rely on another news organisation&apos;s reporting, we say so and credit it.
        We link to or name our sources so readers can check them.
      </p>

      <h2>2. Facts before opinions</h2>
      <p>
        We keep what is confirmed separate from what is claimed, alleged or expected. When something is
        still unclear, we say that it is unclear. Analysis and opinion are clearly presented as such.
      </p>

      <h2>3. Fairness</h2>
      <p>
        We aim to represent different sides of a story fairly and in their own words. We do not publish
        content intended to mislead, and we avoid sensational headlines that the story does not support.
      </p>

      <h2>4. Myth vs Fact checks</h2>
      <p>
        When we check a viral claim, we explain what the claim says, what the evidence shows and where
        that evidence comes from. If the evidence is mixed, our verdict says so.
      </p>

      <h2>5. Corrections</h2>
      <p>
        If we get something wrong, we fix it promptly and add a note to the page saying what was
        changed and when. We do not quietly edit away mistakes. To report an error, please{" "}
        <Link href="/contact">contact us</Link> with a link to the page and what you believe is wrong.
      </p>

      <h2>6. Independence</h2>
      <p>
        Our editorial decisions are our own. Any sponsored content or partnership will be clearly
        labelled as such.
      </p>
    </ContentPage>
  );
}
