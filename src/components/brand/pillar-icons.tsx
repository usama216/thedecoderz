/** Icons for the three pillars, the same ones as on the "3 Perspectives" post. */

export function PakistanIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <defs>
        <mask id="pillar-crescent" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
          <rect width="24" height="24" fill="#fff" />
          <circle cx="13.6" cy="10.4" r="6.6" fill="#000" />
        </mask>
      </defs>
      <circle cx="10.5" cy="13" r="8" fill="currentColor" mask="url(#pillar-crescent)" />
      <path
        d="M18.2 4.2 l0.95 2.05 2.25 .25 -1.68 1.52 .47 2.2 -1.99 -1.12 -1.99 1.12 .47 -2.2 -1.68 -1.52 2.25 -.25z"
        fill="currentColor"
      />
    </svg>
  );
}

export function GlobeIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <circle cx="12" cy="12" r="9" />
        <ellipse cx="12" cy="12" rx="4" ry="9" />
        <path d="M3 12h18M4.6 7.5h14.8M4.6 16.5h14.8" />
      </g>
    </svg>
  );
}

export function BoltIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        d="M13 2.5 5 13.5h6l-1 8 8-11h-6l1-8z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}
