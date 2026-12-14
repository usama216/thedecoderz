import Link from "next/link";
import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

/** Small mono, letter-spaced label — the "PAKISTAN · GLOBAL · TECH" style. */
export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`font-mono text-xs font-medium tracking-[0.2em] text-muted uppercase ${className}`}>
      {children}
    </p>
  );
}

export function SectionHeading({ eyebrow, children }: { eyebrow: string; children: ReactNode }) {
  return (
    <div className="mb-10 sm:mb-14">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-4 text-4xl font-extrabold leading-[0.95] tracking-[-0.04em] text-balance sm:text-6xl">
        {children}
      </h2>
    </div>
  );
}

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
};

export function ButtonLink({ href, children, variant = "primary" }: ButtonProps) {
  const styles =
    variant === "primary"
      ? "bg-paper text-ink hover:bg-accent"
      : "text-paper ring-1 ring-line hover:ring-accent hover:text-accent";
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-base font-bold transition-colors ${styles}`}
    >
      {children}
    </Link>
  );
}

/** Rounded card used across the site (matches the post cards). */
export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-3xl bg-surface p-7 ring-1 ring-line ring-inset sm:p-8 ${className}`}>
      {children}
    </div>
  );
}
