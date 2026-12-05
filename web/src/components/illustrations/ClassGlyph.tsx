import type { ClassKey } from "@/content/classes";

/*
 * Small drawing per class (design-handoff/generators/blocks.py glyph()), used on
 * related-class cards and class lists. Decorative: the card text names the class.
 */
const hand = "font-hand font-bold";

export function ClassGlyph({ k }: { k: ClassKey | "daycare" }) {
  switch (k) {
    case "abacus":
      return (
        <svg width="64" height="40" viewBox="0 0 64 40" fill="none" aria-hidden="true">
          <rect x="2" y="2" width="60" height="36" rx="7" stroke="var(--ink)" strokeWidth="3" />
          <path d="M2 15h60M2 27h60" stroke="var(--ink)" strokeWidth="2" />
          <g stroke="var(--ink)" strokeWidth="1.5">
            <circle cx="14" cy="15" r="5" fill="var(--coral)" />
            <circle cx="24" cy="15" r="5" fill="var(--coral)" />
            <circle cx="48" cy="27" r="5" fill="var(--mint)" />
            <circle cx="14" cy="27" r="5" fill="var(--butter)" />
          </g>
        </svg>
      );
    case "vedic":
      return (
        <span aria-hidden="true" className={`${hand} text-center text-xl leading-[1.05]`}>
          98 × 97
          <br />= 9506
        </span>
      );
    case "hindi":
      return (
        <span aria-hidden="true" lang="hi" className={`${hand} text-[30px] leading-none`}>
          अ आ
        </span>
      );
    case "handwriting":
      return (
        <span aria-hidden="true" className={`${hand} text-[28px] leading-none`}>
          Aa Bb
        </span>
      );
    case "speaking":
      return (
        <svg width="34" height="40" viewBox="0 0 24 28" fill="none" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <rect x="8" y="2" width="8" height="14" rx="4" fill="var(--coral)" />
          <path d="M4 12c0 5 3.6 8 8 8s8-3 8-8M12 20v5M8 26h8" />
        </svg>
      );
    case "tuition":
      return (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="var(--ink)" strokeWidth="1.8" aria-hidden="true">
          <path d="M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z" />
        </svg>
      );
    case "english":
      return (
        <span aria-hidden="true" className={`${hand} text-2xl leading-none`}>
          Hello!
        </span>
      );
    case "art":
      return (
        <svg width="44" height="36" viewBox="0 0 44 36" fill="none" aria-hidden="true">
          <path
            d="M22 2C10 2 2 9 2 17c0 7 6 11 13 9 4-1 3-6 7-6 5 0 4 6 11 6 6 0 9-5 9-10C42 8 33 2 22 2z"
            fill="#fff"
            stroke="var(--ink)"
            strokeWidth="2.5"
          />
          <circle cx="12" cy="13" r="3.5" fill="var(--coral)" />
          <circle cx="21" cy="9" r="3.5" fill="var(--butter)" />
          <circle cx="31" cy="11" r="3.5" fill="var(--mint)" />
          <circle cx="35" cy="19" r="3.5" fill="var(--sky)" />
        </svg>
      );
    case "personality":
      return (
        <span aria-hidden="true" className={`${hand} text-center text-xl leading-[1.05]`}>
          Hello,
          <br />
          I’m me!
        </span>
      );
    case "calligraphy":
      return (
        <svg width="52" height="36" viewBox="0 0 52 36" fill="none" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
          <path d="M4 28c8-18 18-24 22-16 3 7-8 16-4 18 5 3 12-18 20-18 6 0 4 10 6 10" />
        </svg>
      );
    case "daycare":
      return (
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" stroke="var(--ink)" strokeWidth="2.5" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 20L20 8l14 12v14H6z" fill="#fff" />
          <rect x="16" y="24" width="8" height="10" fill="var(--butter)" />
        </svg>
      );
  }
}
