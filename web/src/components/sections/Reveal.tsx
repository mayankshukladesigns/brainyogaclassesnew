"use client";

import { useEffect, useRef, type ReactNode } from "react";

/*
 * Restrained scroll reveal (BUILD-BRIEF §5): only section headings and
 * illustration panels, once, rising 20px and fading in over 400ms.
 *
 * CSS does the animation (.reveal in globals.css). The hidden start state is
 * applied only when scripting is enabled (@media (scripting: enabled)), so
 * without JavaScript the content is simply visible. No Motion needed.
 */
export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      el.dataset.shown = "";
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.dataset.shown = "";
            io.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}
