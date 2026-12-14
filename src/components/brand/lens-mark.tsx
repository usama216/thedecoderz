import { useId } from "react";

type LensMarkProps = {
  className?: string;
  /** Colour of the "D". */
  frame?: string;
  /** Colour of the magnifying glass. */
  lens?: string;
  /** Draw the small highlight inside the lens. */
  glint?: boolean;
  title?: string;
};

/**
 * The Decoderz logo mark (Option A — The Lens): a "D" holding a magnifying
 * glass whose handle breaks out of the letter. The break is a mask, so the
 * mark works on any background.
 */
export function LensMark({
  className,
  frame = "var(--color-paper)",
  lens = "var(--color-accent)",
  glint = true,
  title,
}: LensMarkProps) {
  const maskId = `lens-${useId().replace(/:/g, "")}`;

  return (
    <svg
      viewBox="14 8 96 104"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="120" height="120">
          <rect width="120" height="120" fill="#fff" />
          <path d="M68 72 L98 102" stroke="#000" strokeWidth="22" strokeLinecap="round" />
        </mask>
      </defs>
      <path
        d="M22 16 H58 A44 44 0 0 1 58 104 H22 Z"
        fill="none"
        stroke={frame}
        strokeWidth="12"
        strokeLinejoin="round"
        mask={`url(#${maskId})`}
      />
      <circle cx="54" cy="58" r="18" fill="none" stroke={lens} strokeWidth="9" />
      <path d="M68 72 L98 102" stroke={lens} strokeWidth="11" strokeLinecap="round" />
      {glint && (
        <path
          d="M46 50 A11 11 0 0 1 58 46"
          fill="none"
          stroke={frame}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}
