"use client";

import { usePathname } from "next/navigation";
import { demoHref } from "@/content/nav";
import { PillButton } from "@/components/ui/PillButton";

/** "Book a free demo" in the header: goes to the nearest demo form for the current page. */
export function HeaderCta() {
  const pathname = usePathname();
  return (
    <PillButton href={demoHref(pathname)} size="sm" className="flex-none max-sm:hidden">
      Book a free demo
    </PillButton>
  );
}
