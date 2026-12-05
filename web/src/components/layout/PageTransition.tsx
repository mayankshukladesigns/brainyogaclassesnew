import { ViewTransition, type ReactNode } from "react";

/*
 * Wrap each page's content in this (in page.tsx, not the layout: layouts persist
 * across navigations, so enter/exit never fire there). On route change the old
 * page fades out and the new one fades in rising 12px; see globals.css.
 * First page load is not a transition, so nothing animates then.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      {children}
    </ViewTransition>
  );
}
