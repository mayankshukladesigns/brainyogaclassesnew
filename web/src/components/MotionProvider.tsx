"use client";

import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import type { ReactNode } from "react";

/*
 * Motion, kept small: LazyMotion loads only the DOM animation features, and
 * `strict` makes sure components use the lightweight `m.*` elements
 * (import * as m from "motion/react-m"), never the full `motion.*` bundle.
 * reducedMotion="user": with prefers-reduced-motion, transforms are skipped and
 * only opacity animates (BUILD-BRIEF §5).
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
