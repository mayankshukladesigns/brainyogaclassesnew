import type { CSSProperties, ReactNode } from "react";

/*
 * Hand-drawn margin doodles for the lavender "maths copy" sections, from
 * design-handoff/generators/paper.py (same positions, rotations and drawings).
 * Decorative only; hidden under 1240px (.doodle in globals.css).
 */
export type DoodleVariant = "maths" | "words" | "form";

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const Beads = () => (
  <svg width="118" height="34" viewBox="0 0 118 34" {...stroke}>
    <path d="M2 17h114" />
    {[20, 44, 68, 100].map((cx) => (
      <circle key={cx} cx={cx} cy="17" r="11" fill="#EFE7FB" />
    ))}
  </svg>
);
const Star = () => (
  <svg width="46" height="46" viewBox="0 0 46 46" {...stroke}>
    <path d="M23 4l5.6 12.4 13.4 1.4-10 9.2 2.8 13.2L23 33.4 11.2 40.2 14 27 4 17.8l13.4-1.4z" />
  </svg>
);
const Arrow = () => (
  <svg width="96" height="64" viewBox="0 0 96 64" {...stroke}>
    <path d="M6 52C22 16 52 6 62 22c8 13-14 22-14 8 0-14 24-22 40-14" />
    <path d="M80 8l9 8-11 4" />
  </svg>
);
const Heart = () => (
  <svg width="44" height="40" viewBox="0 0 44 40" {...stroke}>
    <path d="M22 36C8 26 3 18 5 11c2-7 12-9 17 0 5-9 15-7 17 0 2 7-3 15-17 25z" />
  </svg>
);
const Smile = () => (
  <svg width="52" height="52" viewBox="0 0 52 52" {...stroke}>
    <circle cx="26" cy="26" r="21" />
    <path d="M18 21v1M34 21v1M16 31c5 8 15 8 20 0" />
  </svg>
);
const Pencil = () => (
  <svg width="120" height="34" viewBox="0 0 120 34" {...stroke}>
    <path d="M8 10h84l20 7-20 7H8z" />
    <path d="M92 10v14M24 10v14" />
  </svg>
);
const Plane = () => (
  <svg width="74" height="58" viewBox="0 0 74 58" {...stroke}>
    <path d="M4 26L70 4 52 54 36 34z" />
    <path d="M36 34L70 4" />
  </svg>
);
const Squiggle = () => (
  <svg width="110" height="24" viewBox="0 0 110 24" {...stroke}>
    <path d="M4 14c10-12 18 10 28 0s18 10 28 0 18 10 28 0 14 4 18 0" />
  </svg>
);

const text = (t: string, size: number, lang?: string) => (
  <span lang={lang} style={{ fontSize: size }}>
    {t}
  </span>
);

type Doodle = { pos: CSSProperties; rot: number; art: ReactNode };

const VARIANTS: Record<DoodleVariant, Doodle[]> = {
  maths: [
    { pos: { left: 28, top: 34 }, rot: -8, art: text("7 × 8 = 56", 26) },
    { pos: { left: 30, top: "46%" }, rot: 4, art: <Beads /> },
    { pos: { left: 58, bottom: 120 }, rot: -12, art: <Star /> },
    { pos: { right: 40, top: 92 }, rot: 6, art: text("1 2 3 4", 32) },
    { pos: { right: 56, top: "42%" }, rot: -4, art: text("+ − × ÷", 30) },
    { pos: { right: 36, bottom: 96 }, rot: 8, art: <Arrow /> },
  ],
  words: [
    { pos: { left: 40, top: 72 }, rot: -6, art: <span style={{ fontSize: 120, opacity: 0.7 }}>“</span> },
    { pos: { left: 62, top: "52%" }, rot: -10, art: <Heart /> },
    { pos: { left: 34, bottom: 84 }, rot: 5, art: text("abc", 34) },
    { pos: { right: 52, top: 96 }, rot: 8, art: <Smile /> },
    { pos: { right: 40, top: "48%" }, rot: -5, art: text("अ आ", 34, "hi") },
    { pos: { right: 44, bottom: 70 }, rot: -6, art: <Squiggle /> },
  ],
  form: [
    { pos: { left: 36, top: 120 }, rot: -14, art: <Pencil /> },
    { pos: { left: 60, top: "46%" }, rot: -8, art: text("A+", 40) },
    { pos: { left: 44, bottom: 110 }, rot: 4, art: text("✓ ✓", 34) },
    { pos: { right: 44, top: 110 }, rot: 10, art: <Plane /> },
    { pos: { right: 58, top: "50%" }, rot: 14, art: <Star /> },
    { pos: { right: 36, bottom: 90 }, rot: -6, art: text("1, 2, 3...", 30) },
  ],
};

export function Doodles({ variant }: { variant: DoodleVariant }) {
  return (
    <>
      {VARIANTS[variant].map((d, i) => (
        <span key={i} aria-hidden="true" className="doodle" style={{ ...d.pos, transform: `rotate(${d.rot}deg)` }}>
          {d.art}
        </span>
      ))}
    </>
  );
}
