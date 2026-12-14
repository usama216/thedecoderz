import { cacheLife } from "next/cache";
import { Logo } from "@/components/brand/logo";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { siteConfig, socialLinks } from "@/config/site";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function SiteFooter() {
  const liveSocials = socialLinks.filter((s) => s.href);

  return (
    <footer className="border-t border-line">
      <Container className="flex flex-col gap-8 py-12 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-4">
          <Logo size="sm" />
          <p className="max-w-sm text-sm leading-relaxed text-soft">{siteConfig.description}</p>
          {liveSocials.length > 0 && (
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
              {liveSocials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer me"
                    className="text-soft transition-colors hover:text-accent"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="space-y-2 sm:text-right">
          <Eyebrow>{siteConfig.pillarsLine}</Eyebrow>
          <p className="font-mono text-xs text-muted">
            © {await getCurrentYear()} {siteConfig.name}. {siteConfig.tagline}.
          </p>
        </div>
      </Container>
    </footer>
  );
}
