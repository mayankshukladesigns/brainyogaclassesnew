"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { CloseIcon, MenuIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { PillButton } from "@/components/ui/PillButton";
import { activeNavHref, demoHref, mainNav } from "@/content/nav";
import { site } from "@/content/site";

/*
 * Menu button + full-height sheet, shown under 1180px. Not drawn in the design;
 * extended in its visual language (BUILD-BRIEF §4): large links, Call and
 * WhatsApp at the bottom.
 *
 * Uses a native modal <dialog>: it traps focus, makes the page behind inert,
 * closes on Esc and returns focus to the menu button, with no extra JavaScript.
 */
export function MobileMenu() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const active = activeNavHref(pathname);

  // Close when the route changes (link tap, or browser back/forward).
  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        aria-label="Open menu"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
        className="hidden size-12 flex-none cursor-pointer place-items-center rounded-pill border-2 border-ink bg-white text-ink max-xl:grid"
      >
        <MenuIcon size={20} />
      </button>

      <dialog ref={dialogRef} aria-label="Site menu" className="menu-sheet">
        <div className="flex min-h-full flex-col px-(--gutter) pt-[18px] pb-8 max-sm:pt-3.5">
          <div className="flex justify-end">
            <button
              type="button"
              aria-label="Close menu"
              onClick={close}
              className="grid size-12 cursor-pointer place-items-center rounded-pill border-2 border-ink bg-white text-ink"
            >
              <CloseIcon size={20} />
            </button>
          </div>

          <nav aria-label="Menu" className="mt-4">
            <ul className="grid gap-1">
              {mainNav.map((item) => {
                const isActive = item.href === active;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex min-h-(--tap) items-center gap-3 py-1.5 text-[30px] leading-tight tracking-[-0.6px] no-underline max-sm:text-[26px] ${
                        isActive ? "font-extrabold" : "font-semibold"
                      }`}
                    >
                      {isActive && (
                        <span aria-hidden="true" className="size-3 flex-none rounded-pill bg-coral" />
                      )}
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-auto grid gap-3 pt-10">
            <PillButton href={demoHref(pathname)} onClick={close} size="lg" className="justify-between">
              Book a free demo
            </PillButton>
            <div className="grid grid-cols-2 gap-3">
              <a
                href={site.phoneHref}
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-pill border-3 border-ink font-semibold text-ink no-underline hover:text-ink"
              >
                <PhoneIcon size={20} />
                Call
              </a>
              <a
                href={site.whatsappHref}
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-pill bg-whatsapp font-semibold text-white no-underline hover:text-white"
              >
                <WhatsAppIcon size={20} />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
