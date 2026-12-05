"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ViewTransition } from "react";
import { activeNavHref, mainNav } from "@/content/nav";

/*
 * Desktop header links. The current page is bold with a coral underline; the
 * underline is a shared view-transition element, so it slides to the new link
 * on navigation (BUILD-BRIEF §5).
 */
export function NavLinks() {
  const pathname = usePathname();
  const active = activeNavHref(pathname);

  return (
    <nav
      aria-label="Main"
      className="mx-auto flex gap-[22px] text-[15.5px] font-medium whitespace-nowrap max-xl:hidden"
    >
      {mainNav.map((item) => {
        const isActive = item.href === active;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={`relative pb-[5px] no-underline ${isActive ? "font-bold" : ""}`}
          >
            {item.label}
            {isActive && (
              <ViewTransition name="nav-underline">
                <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-coral" />
              </ViewTransition>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
