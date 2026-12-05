import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/*
 * Secondary action from the design's ghost() helper: 2px outline, no fill.
 * `light` is for use on plum panels.
 */
type GhostButtonProps = Omit<ComponentProps<typeof Link>, "className" | "children"> & {
  children: ReactNode;
  light?: boolean;
  className?: string;
};

export function GhostButton({ children, light = false, className = "", ...linkProps }: GhostButtonProps) {
  const tone = light
    ? "border-white text-white hover:bg-white/10 hover:text-white"
    : "border-ink text-ink hover:bg-lavender-50 hover:text-ink";
  return (
    <Link
      {...linkProps}
      className={`inline-flex min-h-(--tap) items-center justify-center gap-2 rounded-pill border-2 px-6 py-[13px] text-[17px] leading-tight font-semibold no-underline transition-[translate,background-color] duration-200 ease-soft hover:-translate-y-0.5 active:scale-[0.98] motion-reduce:hover:translate-y-0 ${tone} ${className}`}
    >
      {children}
    </Link>
  );
}
