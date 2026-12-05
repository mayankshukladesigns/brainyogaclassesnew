import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowUpRight } from "@/components/icons";

/*
 * Primary call-to-action pill from the design: label + a round "arrow" bead.
 * Hover lifts 2px and turns the bead 45°, press scales to 0.98 (BUILD-BRIEF §5).
 */

const sizes = {
  // Header "Book a free demo"
  sm: { pill: "gap-2.5 py-2 pr-2 pl-5 text-[15px]", bead: "size-8", arrow: 16 },
  // In-card CTAs ("See the Abacus class")
  md: { pill: "gap-3 py-2 pr-2 pl-[22px] text-base", bead: "size-[34px]", arrow: 16 },
  // Section CTAs: the design's shared pill() helper
  lg: { pill: "gap-3 py-2.5 pr-2.5 pl-[26px] text-[17px]", bead: "size-10", arrow: 16 },
} as const;

const tones = {
  plum: { pill: "bg-ink font-semibold text-white hover:text-white", bead: "bg-coral text-ink" },
  coral: { pill: "bg-coral font-bold text-ink hover:text-ink", bead: "bg-ink text-white" },
  mint: { pill: "bg-mint font-semibold text-ink hover:text-ink", bead: "bg-ink text-white" },
} as const;

export const pillBase =
  "group inline-flex min-h-(--tap) items-center rounded-pill leading-tight no-underline " +
  "transition-transform duration-200 ease-soft hover:-translate-y-0.5 active:scale-[0.98] " +
  "motion-reduce:hover:translate-y-0";

export const beadBase =
  "grid flex-none place-items-center rounded-pill transition-transform duration-200 ease-soft " +
  "group-hover:rotate-45";

type PillButtonProps = Omit<ComponentProps<typeof Link>, "className" | "children"> & {
  children: ReactNode;
  size?: keyof typeof sizes;
  tone?: keyof typeof tones;
  className?: string;
};

export function PillButton({
  children,
  size = "lg",
  tone = "plum",
  className = "",
  ...linkProps
}: PillButtonProps) {
  const s = sizes[size];
  const t = tones[tone];
  return (
    <Link {...linkProps} className={`${pillBase} ${s.pill} ${t.pill} ${className}`}>
      {children}
      <span className={`${beadBase} ${s.bead} ${t.bead}`}>
        <ArrowUpRight size={s.arrow} />
      </span>
    </Link>
  );
}
