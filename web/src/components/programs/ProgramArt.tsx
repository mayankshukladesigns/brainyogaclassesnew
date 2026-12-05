import type { ReactNode } from "react";
import type { ClassKey } from "@/content/classes";

/*
 * The illustration at the top of each class card on /programs
 * (design-handoff/generators/programs.py ILL). Decorative.
 */
const art: Record<ClassKey, ReactNode> = {
  abacus: (
    <svg width="230" height="112" viewBox="0 0 230 112" fill="none">
      <rect x="5" y="5" width="220" height="102" rx="14" stroke="var(--ink)" strokeWidth="4" />
      <path d="M5 34h220M5 56h220M5 78h220" stroke="var(--ink)" strokeWidth="3" />
      <g stroke="var(--ink)" strokeWidth="2">
        <circle cx="30" cy="34" r="10" fill="var(--coral)" />
        <circle cx="52" cy="34" r="10" fill="var(--coral)" />
        <circle cx="150" cy="34" r="10" fill="var(--lavender)" />
        <circle cx="30" cy="56" r="10" fill="var(--butter)" />
        <circle cx="128" cy="56" r="10" fill="var(--lavender)" />
        <circle cx="150" cy="56" r="10" fill="var(--lavender)" />
        <circle cx="172" cy="56" r="10" fill="var(--lavender)" />
        <circle cx="30" cy="78" r="10" fill="var(--mint)" />
        <circle cx="52" cy="78" r="10" fill="var(--mint)" />
        <circle cx="74" cy="78" r="10" fill="var(--mint)" />
        <circle cx="194" cy="78" r="10" fill="var(--lavender)" />
      </g>
    </svg>
  ),
  vedic: (
    <span className="rotate-[-3deg] text-center font-hand text-[38px] leading-[1.1]">
      98 × 97
      <br />
      <span className="text-red-ink">= 9506 ✓</span>
    </span>
  ),
  tuition: (
    <svg width="200" height="116" viewBox="0 0 200 116" fill="none">
      <g stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round">
        <rect x="30" y="74" width="140" height="26" rx="5" fill="var(--sky)" />
        <rect x="40" y="48" width="126" height="26" rx="5" fill="var(--butter)" transform="rotate(-3 103 61)" />
        <rect x="34" y="20" width="132" height="26" rx="5" fill="var(--coral)" transform="rotate(2 100 33)" />
        <path d="M52 86h40M58 60h30M50 32h44" strokeWidth="2.4" />
      </g>
    </svg>
  ),
  handwriting: (
    <span
      className="grid size-full place-items-center shadow-[inset_46px_0_0_-44px_var(--margin-red)]"
      style={{ backgroundImage: "repeating-linear-gradient(#FFFDF8 0 31px, var(--rule-blue) 31px 33px)" }}
    >
      <span className="font-hand text-[46px] leading-none">Aa Bb Cc</span>
    </span>
  ),
  calligraphy: (
    <svg width="230" height="112" viewBox="0 0 230 112" fill="none">
      <path
        d="M24 78c22-40 46-52 58-38 10 12-14 38-4 44 12 8 34-38 52-40 16-2 4 28 18 30 12 2 30-22 50-34"
        stroke="var(--ink)"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path d="M24 78c22-40 46-52 58-38" stroke="var(--lavender)" strokeWidth="9" strokeLinecap="round" opacity=".55" />
      <g transform="rotate(35 196 34)" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round">
        <path d="M186 10h20v30l-10 22-10-22z" fill="var(--butter)" />
        <path d="M196 40v14" />
        <circle cx="196" cy="38" r="3" fill="var(--ink)" />
      </g>
    </svg>
  ),
  hindi: (
    <span lang="hi" className="font-hand text-[54px] leading-none tracking-[6px]">
      अ आ इ ई
    </span>
  ),
  english: (
    <span className="relative rotate-[-2deg] rounded-[22px] border-3 border-ink bg-white px-5 py-3 font-hand text-[25px]">
      Ma’am, may I answer?
      <span className="absolute -bottom-3.5 left-[26px] size-[22px] rotate-45 border-r-3 border-b-3 border-ink bg-white" />
    </span>
  ),
  speaking: (
    <svg width="200" height="118" viewBox="0 0 200 118" fill="none">
      <g stroke="var(--ink)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="84" y="8" width="32" height="52" rx="16" fill="var(--coral)" />
        <path d="M72 44c0 18 12 28 28 28s28-10 28-28M100 72v24M76 108h48" />
        <path d="M40 30c-8 10-8 24 0 34M24 20c-14 18-14 42 0 56M160 30c8 10 8 24 0 34M176 20c14 18 14 42 0 56" stroke="var(--lavender)" />
      </g>
    </svg>
  ),
  personality: (
    <span className="w-[210px] rotate-[3deg] overflow-hidden rounded-[18px] border-3 border-ink bg-white">
      <span className="block bg-ink py-1.5 text-center text-lg font-extrabold text-white">Hello, I’m</span>
      <span className="block pt-2 pb-1.5 text-center font-hand text-[30px] text-red-ink">confident!</span>
    </span>
  ),
  art: (
    <svg width="210" height="118" viewBox="0 0 210 118" fill="none">
      <path
        d="M104 8C52 8 14 34 14 66c0 26 26 44 54 38 18-4 12-22 30-24 20-2 18 22 44 22 28 0 54-18 54-42C196 30 156 8 104 8z"
        fill="#fff"
        stroke="var(--ink)"
        strokeWidth="3.5"
      />
      <g stroke="var(--ink)" strokeWidth="2">
        <circle cx="58" cy="50" r="12" fill="var(--coral)" />
        <circle cx="96" cy="34" r="12" fill="var(--butter)" />
        <circle cx="138" cy="38" r="12" fill="var(--mint)" />
        <circle cx="166" cy="66" r="12" fill="var(--sky)" />
        <circle cx="48" cy="82" r="10" fill="var(--lavender)" />
      </g>
    </svg>
  ),
};

/** Server-rendered illustrations, passed to the (client) explorer as props. */
export const programArt = art;
