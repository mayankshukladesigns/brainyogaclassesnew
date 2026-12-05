import type { ReactNode } from "react";

/*
 * Handwritten Kalam note ("the first class is free!", "we do not rush").
 * Kalam is only for notes, stickers and doodles, never body copy.
 * Size and colour come from the caller as Tailwind classes; the default is the
 * design's red-ink note, slightly rotated.
 */
type HandProps = {
  children: ReactNode;
  className?: string;
  /** Rotation in degrees (the design uses −4 … 4). */
  rotate?: number;
  as?: "span" | "p";
};

export function Hand({ children, className = "text-[22px] text-red-ink", rotate = -2, as: Tag = "span" }: HandProps) {
  return (
    <Tag
      className={`inline-block font-hand leading-[1.15] ${className}`}
      style={rotate ? { transform: `rotate(${rotate}deg)` } : undefined}
    >
      {children}
    </Tag>
  );
}
