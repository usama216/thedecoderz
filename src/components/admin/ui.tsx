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
