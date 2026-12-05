import { WhatsAppIcon } from "@/components/icons";
import { site } from "@/content/site";

/*
 * Floating WhatsApp button (every page). Pops in 2 s after load with one gentle
 * bounce and never repeats: it lives in the root layout, so it doesn't remount on
 * navigation. Animation is CSS (.wa-float in globals.css), no JavaScript.
 * Taps are counted as `whatsapp_click` by the delegated listener in Analytics.tsx.
 */
export function WhatsAppFloat() {
  return (
    <a
      href={site.whatsappHref}
      aria-label="Chat on WhatsApp"
      className="wa-float fixed right-6 bottom-6 z-30 grid size-[58px] place-items-center rounded-pill bg-whatsapp text-white hover:text-white"
    >
      <WhatsAppIcon size={28} />
    </a>
  );
}
