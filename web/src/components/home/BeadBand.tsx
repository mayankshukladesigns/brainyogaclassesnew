"use client";

import { useEffect, useRef, type ReactNode } from "react";

/*
 * Wrapper for the homepage abacus band. When it scrolls into view it sets
 * data-shown (the beads slide into place, see globals.css) and marks the intro
 * as seen, so the beads don't replay on a later visit in this tab.
 */
export function BeadBand({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const show = () => {
      el.dataset.shown = "";
      document.documentElement.classList.add("intro-seen");
    };
    if (!("IntersectionObserver" in window)) {
      show();
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          show();
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`bead-band ${className}`}>
      {children}
    </div>
  );
}
