import { beadBg, type BeadColour } from "@/content/classes";

/* Small drawings for /about (generators/about2.py). All decorative. */

/** Hand-drawn arrow between the "Our story" steps (turns downwards on phones). */
export function StoryArrow() {
  return (
    <svg
      width="64"
      height="40"
      viewBox="0 0 64 40"
      fill="none"
      stroke="var(--ink)"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M4 26c14-16 34-18 52-8" />
      <path d="M48 10l10 8-11 6" />
    </svg>
  );
}

/** A row of abacus beads; `first` recolours the first bead (the "1" in 1:5). */
export function BeadRow({
  count,
  colour,
  size,
  gap,
  first,
}: {
  count: number;
  colour: BeadColour;
  size: number;
  gap: number;
  first?: BeadColour;
}) {
  return (
    <span aria-hidden="true" className="flex flex-wrap items-center" style={{ gap }}>
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className={`flex-none rounded-pill border-2 border-ink shadow-[inset_-3px_-3px_0_rgba(42,23,68,0.12)] ${beadBg[i === 0 && first ? first : colour]}`}
          style={{ width: size, height: size }}
        />
      ))}
    </span>
  );
}

const barColours = ["bg-sky", "bg-mint", "bg-butter", "bg-coral", "bg-lavender"] as const;
/** Five rising bars (25+ years). */
export function RisingBars() {
  return (
    <span aria-hidden="true" className="flex items-end gap-[5px]">
      {barColours.map((c, i) => (
        <span key={c} className={`w-4 rounded-[4px] border-2 border-ink ${c}`} style={{ height: 14 + i * 6 }} />
      ))}
    </span>
  );
}

const dotColours = ["bg-coral", "bg-lavender", "bg-mint", "bg-butter", "bg-sky"] as const;
/** Fifty dots, each one ten students (500+). */
export function StudentDots() {
  return (
    <span aria-hidden="true" className="flex max-w-[220px] flex-wrap gap-1">
      {Array.from({ length: 50 }, (_, i) => (
        <span key={i} className={`size-[9px] rounded-pill ${dotColours[i % 5]}`} />
      ))}
    </span>
  );
}

/** Notebook with a bookmark and a tick, on the "Read our full story" card. */
export function NotebookArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 230" width="220" height="230" aria-hidden="true" focusable="false" className={className}>
      <g transform="rotate(-6 110 120)">
        <rect x="34" y="26" width="150" height="186" rx="14" fill="#EEE6FB" stroke="#2A1744" strokeWidth="3" />
      </g>
      <g transform="rotate(3 110 120)">
        <rect x="30" y="18" width="156" height="194" rx="14" fill="#FFFDF8" stroke="#2A1744" strokeWidth="3" />
        <g stroke="#CFE0F5" strokeWidth="2">
          {Array.from({ length: 8 }, (_, i) => (
            <line key={i} x1="32" y1={62 + i * 18} x2="184" y2={62 + i * 18} />
          ))}
        </g>
        <line x1="58" y1="21" x2="58" y2="209" stroke="#F2A3A3" strokeWidth="2" />
        <path d="M70 52c14-6 28 4 42-2s26 2 38-3" fill="none" stroke="#2A1744" strokeWidth="3.5" strokeLinecap="round" />
        <g fill="none" stroke="#6E6382" strokeWidth="2.5" strokeLinecap="round">
          <path d="M70 75h86" />
          <path d="M70 93h72" />
          <path d="M70 111h90" />
          <path d="M70 129h60" />
          <path d="M70 147h82" />
          <path d="M70 165h50" />
        </g>
        <path d="M150 18v44l-11-9-11 9V18" fill="#FF8F66" stroke="#2A1744" strokeWidth="3" strokeLinejoin="round" />
        <circle cx="155" cy="180" r="15" fill="#FFD25E" stroke="#2A1744" strokeWidth="3" />
        <path d="M149 180l4 4 8-9" fill="none" stroke="#2A1744" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

export function ChevronDown() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
      <path d="M6 9l6 6 6-6" fill="none" stroke="#2A1744" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
