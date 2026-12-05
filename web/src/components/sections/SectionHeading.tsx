import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/*
 * Section heading (`.h2` in the design): heavy, tight, shrinking to 38px under
 * 900px and 32px under 560px. Sizes match the design's section variants.
 * `kicker` is the plain line above some headings ("How Vedic Maths works…");
 * the design never uses uppercase eyebrow labels.
 * Headings rise and fade in once as they scroll into view (BUILD-BRIEF §5).
 */
const sizes = {
  56: "text-[56px]",
  52: "text-[52px]",
  48: "text-[48px]",
  44: "text-[44px]",
} as const;

type SectionHeadingProps = {
  children: ReactNode;
  id?: string;
  size?: keyof typeof sizes;
  kicker?: ReactNode;
  as?: "h1" | "h2";
  className?: string;
  reveal?: boolean;
};

export function SectionHeading({
  children,
  id,
  size = 52,
  kicker,
  as: Tag = "h2",
  className = "",
  reveal = true,
}: SectionHeadingProps) {
  const heading = (
    <>
      {kicker && <p className="m-0 text-lg text-text">{kicker}</p>}
      <Tag
        id={id}
        className={`${sizes[size]} leading-[1.05] font-extrabold tracking-[-1.5px] text-balance max-md:text-[38px] max-sm:text-[32px] max-sm:tracking-[-0.8px] ${
          kicker ? "mt-2" : ""
        } ${className}`}
      >
        {children}
      </Tag>
    </>
  );
  return reveal ? <Reveal>{heading}</Reveal> : <div>{heading}</div>;
}
