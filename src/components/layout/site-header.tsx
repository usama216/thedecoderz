import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { Container } from "@/components/ui/primitives";
import { navLinks } from "@/config/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-ink/80 backdrop-blur-md">
      <Container className="flex h-18 items-center justify-between gap-6">
        <Logo size="sm" />
        <nav aria-label="Main" className="flex items-center gap-1 sm:gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="hidden rounded-full px-4 py-2 text-sm font-medium text-soft transition-colors hover:text-paper md:inline-block"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#follow"
            className="rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-accent-hover"
          >
            Follow us
          </Link>
        </nav>
      </Container>
    </header>
  );
}
