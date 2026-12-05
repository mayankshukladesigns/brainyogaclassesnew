import type { ReactNode } from "react";
import { Doodles, type DoodleVariant } from "./Doodles";

/*
 * Page section from the design (`.sec`): side gutters 40/20/18px, content in a
 * 1120px column. `tone="paper"` is the lavender "maths copy" section with the
 * faint squared grid and, optionally, margin doodles (hidden under 1240px).
 */
type SectionProps = {
  children: ReactNode;
  id?: string;
  tone?: "white" | "lavender" | "paper";
  doodles?: DoodleVariant;
  /** Vertical padding as Tailwind classes. Default is the design's 104px. */
  padding?: string;
  /** Classes for the inner 1120px column. */
  innerClassName?: string;
  className?: string;
  labelledBy?: string;
};

const toneClass = {
  white: "",
  lavender: "bg-lavender-50",
  paper: "paper bg-lavender-50",
} as const;

export function Section({
  children,
  id,
  tone = "white",
  doodles,
  padding = "py-(--section-y)",
  innerClassName = "",
  className = "",
  labelledBy,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`px-(--gutter) ${padding} ${toneClass[tone]} ${className}`}
    >
      {tone === "paper" && doodles && <Doodles variant={doodles} />}
      <div className={`mx-auto max-w-site ${innerClassName}`}>{children}</div>
    </section>
  );
}
