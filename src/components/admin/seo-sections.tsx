"use client";

import { EXTRA_LIMITS, type Faq, type Source } from "@/lib/posts/shared";
import type { SeoCheck } from "./seo-score";
import { inputClass } from "./ui";

const smallButton = "rounded-full px-4 py-2 text-sm font-bold ring-1 ring-line ring-inset hover:text-accent hover:ring-accent disabled:opacity-50";
const removeButton = "flex-none rounded-lg px-2 py-1 text-sm font-semibold text-muted hover:text-accent";

function SectionBox({ title, hint, error, children }: { title: string; hint: string; error?: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4 rounded-3xl bg-surface p-5 ring-1 ring-line ring-inset sm:p-6">
      <div>
        <h3 className="font-bold">{title}</h3>
        <p className="mt-1 text-sm text-muted">{hint}</p>
      </div>
      {children}
      {error && <p className="text-sm font-medium text-accent">{error}</p>}
    </section>
  );
}

const update = <T,>(list: T[], index: number, value: T) => list.map((item, i) => (i === index ? value : item));
const remove = <T,>(list: T[], index: number) => list.filter((_, i) => i !== index);

export function TakeawaysEditor({ items, onChange, error }: { items: string[]; onChange: (items: string[]) => void; error?: string }) {
  return (
    <SectionBox
      title="Key takeaways"
      hint="3–5 one-line points. Shown in a box at the top of the article — readers and Google love a quick summary."
      error={error}
    >
      {items.map((item, i) => (
        <div key={i} className="flex items-center gap-2">
          <span className="w-6 flex-none font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
          <input
            aria-label={`Takeaway ${i + 1}`}
            value={item}
            maxLength={200}
            onChange={(e) => onChange(update(items, i, e.target.value))}
            placeholder="One clear point, in one sentence"
            className={inputClass}
          />
          <button type="button" onClick={() => onChange(remove(items, i))} className={removeButton}>
            ✕<span className="sr-only">Remove takeaway {i + 1}</span>
          </button>
        </div>
      ))}
      <button type="button" disabled={items.length >= EXTRA_LIMITS.takeaways} onClick={() => onChange([...items, ""])} className={smallButton}>
        + Add takeaway
      </button>
    </SectionBox>
  );
}

export function FaqEditor({ items, onChange, error }: { items: Faq[]; onChange: (items: Faq[]) => void; error?: string }) {
  return (
    <SectionBox
      title="FAQs"
      hint="Questions people actually type into Google, each with a short, direct answer. Shown under the article."
      error={error}
    >
      {items.map((item, i) => (
        <div key={i} className="space-y-2 rounded-2xl bg-ink p-4 ring-1 ring-line ring-inset">
          <div className="flex items-center gap-2">
            <input
              aria-label={`Question ${i + 1}`}
              value={item.q}
              maxLength={200}
              onChange={(e) => onChange(update(items, i, { ...item, q: e.target.value }))}
              placeholder="Question, e.g. How does … work?"
              className={`${inputClass} font-bold`}
            />
            <button type="button" onClick={() => onChange(remove(items, i))} className={removeButton}>
              ✕<span className="sr-only">Remove question {i + 1}</span>
            </button>
          </div>
          <textarea
            aria-label={`Answer ${i + 1}`}
            value={item.a}
            maxLength={1000}
            rows={3}
            onChange={(e) => onChange(update(items, i, { ...item, a: e.target.value }))}
            placeholder="Answer in 2–3 sentences. Start with the direct answer."
            className={inputClass}
          />
        </div>
      ))}
      <button type="button" disabled={items.length >= EXTRA_LIMITS.faqs} onClick={() => onChange([...items, { q: "", a: "" }])} className={smallButton}>
        + Add question
      </button>
    </SectionBox>
  );
}

export function SourcesEditor({ items, onChange, error }: { items: Source[]; onChange: (items: Source[]) => void; error?: string }) {
  return (
    <SectionBox
      title="Sources"
      hint="Where your facts come from: official reports, statements, data, studies. Listed at the end of the article."
      error={error}
    >
      {items.map((item, i) => (
        <div key={i} className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <input
            aria-label={`Source ${i + 1} name`}
            value={item.title}
            maxLength={200}
            onChange={(e) => onChange(update(items, i, { ...item, title: e.target.value }))}
            placeholder="Name, e.g. World Bank report 2026"
            className={`${inputClass} sm:w-2/5`}
          />
          <input
            aria-label={`Source ${i + 1} link`}
            type="url"
            value={item.url}
            maxLength={500}
            onChange={(e) => onChange(update(items, i, { ...item, url: e.target.value }))}
            placeholder="https://"
            className={`${inputClass} font-mono text-sm`}
          />
          <button type="button" onClick={() => onChange(remove(items, i))} className={`${removeButton} self-end sm:self-auto`}>
            ✕<span className="sr-only">Remove source {i + 1}</span>
          </button>
        </div>
      ))}
      <button type="button" disabled={items.length >= EXTRA_LIMITS.sources} onClick={() => onChange([...items, { title: "", url: "" }])} className={smallButton}>
        + Add source
      </button>
    </SectionBox>
  );
}

export function SeoScore({ checks }: { checks: SeoCheck[] }) {
  const passed = checks.filter((c) => c.ok).length;
  const score = Math.round((passed / checks.length) * 100);
  const tone = score >= 80 ? "bg-pakistan text-pakistan" : score >= 50 ? "bg-global text-global" : "bg-accent text-accent";
  const [bar, text] = tone.split(" ");

  return (
    <div className="space-y-3">
      <div className="flex items-baseline justify-between">
        <p className="text-sm font-bold">SEO score</p>
        <p className={`font-mono text-sm font-bold ${text}`}>
          {score}% · {passed}/{checks.length}
        </p>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-ink ring-1 ring-line ring-inset">
        <div className={`h-full rounded-full ${bar} transition-[width]`} style={{ width: `${score}%` }} />
      </div>
      <ul className="space-y-2 pt-1">
        {checks.map((check) => (
          <li key={check.label} className="flex gap-2.5 text-sm">
            <span aria-hidden className={`mt-0.5 flex-none font-bold ${check.ok ? "text-pakistan" : "text-muted"}`}>
              {check.ok ? "✓" : "○"}
            </span>
            <span>
              <span className={check.ok ? "text-soft" : "text-paper"}>{check.label}</span>
              {!check.ok && <span className="block text-xs text-muted">{check.tip}</span>}
              <span className="sr-only">{check.ok ? " — done" : " — to do"}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
