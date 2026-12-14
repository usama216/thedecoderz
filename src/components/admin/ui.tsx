import type { ReactNode } from "react";

/** Shared admin form styling. */
export const inputClass =
  "w-full rounded-xl bg-ink px-4 py-3 text-paper ring-1 ring-line ring-inset placeholder:text-muted/70 focus:ring-2 focus:ring-accent focus:outline-none aria-[invalid=true]:ring-accent-deep";

export function Field({
  label,
  htmlFor,
  hint,
  error,
  counter,
  children,
}: {
  label: string;
  htmlFor: string;
  hint?: ReactNode;
  error?: string;
  counter?: { value: number; max: number };
  children: ReactNode;
}) {
  const over = counter && counter.value > counter.max;
  return (
    <div className="space-y-2">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={htmlFor} className="text-sm font-bold text-paper">
          {label}
        </label>
        {counter && (
          <span className={`font-mono text-xs ${over ? "text-accent" : "text-muted"}`}>
            {counter.value}/{counter.max}
          </span>
        )}
      </div>
      {children}
      {error ? (
        <p id={`${htmlFor}-error`} className="text-sm font-medium text-accent">
          {error}
        </p>
      ) : (
        hint && <p className="text-sm text-muted">{hint}</p>
      )}
    </div>
  );
}

export function StatusBadge({ status }: { status: "draft" | "published" }) {
  return status === "published" ? (
    <span className="rounded-full bg-pakistan/15 px-2.5 py-1 font-mono text-[11px] tracking-[0.14em] text-pakistan">
      PUBLISHED
    </span>
  ) : (
    <span className="rounded-full bg-line px-2.5 py-1 font-mono text-[11px] tracking-[0.14em] text-soft">DRAFT</span>
  );
}

export function Notice({ tone, children }: { tone: "success" | "error"; children: ReactNode }) {
  return (
    <p
      role={tone === "error" ? "alert" : "status"}
      className={`rounded-xl px-4 py-3 text-sm font-semibold ring-1 ring-inset ${
        tone === "success" ? "bg-pakistan/10 text-pakistan ring-pakistan/40" : "bg-accent/10 text-accent ring-accent/40"
      }`}
    >
      {children}
    </p>
  );
}

/** Title row at the top of every admin page. */
export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string;
  description?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-3xl font-extrabold tracking-[-0.04em] sm:text-4xl">{title}</h1>
        {description && <p className="mt-1.5 text-soft">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
    </div>
  );
}

export const primaryButtonClass =
  "inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-bold text-ink transition-colors hover:bg-accent-hover disabled:opacity-60";

export const secondaryButtonClass =
  "inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-bold text-paper ring-1 ring-line transition-colors ring-inset hover:text-accent hover:ring-accent disabled:opacity-60";

export function Panel({ title, action, children, className = "" }: { title?: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`rounded-3xl bg-surface ring-1 ring-line ring-inset ${className}`}>
      {title && (
        <div className="flex items-center justify-between gap-4 rounded-t-3xl border-b border-line bg-white/[0.02] px-6 py-4">
          <h2 className="font-extrabold tracking-[-0.02em]">{title}</h2>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="rounded-3xl bg-surface p-10 text-center ring-1 ring-line ring-inset">
      <p className="text-xl font-extrabold">{title}</p>
      {children && <div className="mt-2 text-soft">{children}</div>}
    </div>
  );
}
