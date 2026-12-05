"use client";

import { useEffect } from "react";

/*
 * Records that this tab has seen the homepage intro (the inline script in the
 * root layout reads the flag on the next full page load), and stops the intro
 * replaying if the visitor comes back to "/" by client-side navigation.
 * The intro's last animation ends at ~1.4s; removing the class after that
 * changes nothing on screen.
 */
export function HomeIntro() {
  useEffect(() => {
    try {
      sessionStorage.setItem("by-intro", "1");
    } catch {
      // Storage blocked (private mode settings): the intro may replay; harmless.
    }
    const timer = window.setTimeout(() => document.documentElement.classList.remove("intro-play"), 1600);
    return () => window.clearTimeout(timer);
  }, []);
  return null;
}
