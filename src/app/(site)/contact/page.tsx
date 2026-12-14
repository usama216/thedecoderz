import { ContentPage } from "@/components/layout/content-page";
import { siteConfig, socialLinks } from "@/config/site";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Contact The Decoderz with story tips, corrections, questions or partnership enquiries.",
  path: "/contact",
});

const reasons = [
  { title: "Story tips", body: "A story you think needs decoding? Send it to us with any links or documents." },
  { title: "Corrections", body: "Spotted a mistake? Tell us the page and what is wrong — we fix errors openly." },
  { title: "Partnerships", body: "Brands, universities and organisations interested in working with us." },
];

export default function ContactPage() {
  const live = socialLinks.filter((s) => s.href);
  const email = siteConfig.contactEmail;

  return (
    <ContentPage
      eyebrow="CONTACT"
      title={
        <>
          Get in <span className="text-accent">touch.</span>
        </>
      }
      crumb="Contact"
      path="/contact"
      intro="Story tips, corrections, questions or partnerships — we read every message."
    >
      <div className="grid gap-4 sm:grid-cols-3">
        {reasons.map((r) => (
          <div key={r.title} className="rounded-3xl bg-surface p-6 ring-1 ring-line ring-inset">
            <h2 className="pt-0! text-xl!">{r.title}</h2>
            <p className="mt-2 text-base">{r.body}</p>
          </div>
        ))}
      </div>

      {email && (
        <>
          <h2>Email</h2>
          <p>
            <a href={`mailto:${email}`}>{email}</a>
          </p>
        </>
      )}

      {live.length > 0 && (
        <>
          <h2>{email ? "Social media" : "Message us"}</h2>
          <p>{email ? "You can also reach us here:" : "The fastest way to reach us is a direct message:"}</p>
          <ul>
            {live.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer me">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
    </ContentPage>
  );
}
