import { Bricolage_Grotesque, Kalam, Mukta } from "next/font/google";

/*
 * Fonts are self-hosted by next/font at build time (no Google Fonts CDN at runtime,
 * SECURITY-PROMPT §1.11). Each exposes a CSS variable that globals.css maps to
 * Tailwind's font-sans / font-hand / font-hindi.
 */

/** Body and headings. Variable font: wght 200–800 plus the optical-size axis. */
export const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
  variable: "--font-bricolage",
});

/**
 * Handwritten notes, stickers and doodles only. Never body copy.
 * Only the Latin files are preloaded (`subsets`); the Devanagari @font-face rules are
 * still in the CSS, so Hindi words in drawings load their glyphs when they appear.
 * (Preloading Devanagari cost ~100 KB on every page and delayed hero photos.)
 */
export const kalam = Kalam({
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-kalam",
});

/** Devanagari UI (the हिंदी switch now, Hindi pages later). Not needed for first paint. */
export const mukta = Mukta({
  weight: ["500", "600"],
  subsets: ["devanagari"],
  display: "swap",
  preload: false,
  variable: "--font-mukta",
});

export const fontVariables = `${bricolage.variable} ${kalam.variable} ${mukta.variable}`;
