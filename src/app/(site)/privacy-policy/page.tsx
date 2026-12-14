import Link from "next/link";
import { ContentPage } from "@/components/layout/content-page";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How The Decoderz handles information when you visit thedecoderz.com.",
  path: "/privacy-policy",
});

// Keep this page in step with what the site actually does. When accounts,
// newsletters, comments, job applications or ads are added, update it first.
export default function PrivacyPolicyPage() {
  return (
    <ContentPage
      eyebrow="LEGAL"
      title={
        <>
          Privacy <span className="text-accent">policy.</span>
        </>
      }
      crumb="Privacy policy"
      path="/privacy-policy"
      updated="14 DECEMBER 2026"
      intro="We collect as little information as possible. This page explains what is collected when you visit our website and why."
    >
      <h2>What we collect</h2>
      <p>
        You can read our website without creating an account or giving us any personal information.
        We do not currently run user accounts, comments, newsletters or advertising on this site.
      </p>

      <h2>Analytics and performance</h2>
      <p>
        We use privacy-friendly analytics from our hosting provider, Vercel, to understand which pages
        are read and how fast they load. These tools do not use cookies and report only aggregated
        statistics — such as page views, country, browser and device type — not information that
        identifies you personally.
      </p>

      <h2>Server logs</h2>
      <p>
        Like any website, our hosting provider automatically processes technical information such as
        IP addresses and browser details in order to deliver pages and protect the site from abuse.
      </p>

      <h2>Links to other websites</h2>
      <p>
        Our pages link to social networks such as Instagram and Facebook and to the sources we cite.
        Those websites have their own privacy policies, which apply when you visit them.
      </p>

      <h2>When you contact us</h2>
      <p>
        If you send us a message, we use your name and contact details only to reply to you.
      </p>

      <h2>Changes</h2>
      <p>
        As we add new features, we will update this page and the date above. Questions about privacy?{" "}
        <Link href="/contact">Contact us</Link>.
      </p>
    </ContentPage>
  );
}
