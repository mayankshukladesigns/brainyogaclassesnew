import Link from "next/link";
import { ArrowUpRight } from "@/components/icons";
import { ClassGlyph } from "@/components/illustrations/ClassGlyph";
import { beadBg, getClass, type ClassKey } from "@/content/classes";

/*
 * Related-class card (blocks.py related_cards): bead-coloured card with the
 * class glyph on white, name + one line, and a round arrow.
 * The visible text is the link's accessible name (no aria-label override).
 */
export function RelatedClassCard({ k }: { k: ClassKey }) {
  const c = getClass(k);
  return (
    <Link
      href={`/${c.slug}`}
      className={`group grid grid-cols-[84px_1fr_44px] items-center gap-4 rounded-[24px] px-5 py-[18px] text-ink no-underline transition-transform duration-200 ease-soft hover:-translate-y-0.5 hover:text-ink motion-reduce:hover:translate-y-0 max-sm:grid-cols-[64px_1fr_44px] max-sm:gap-3 max-sm:px-4 ${beadBg[c.colour]}`}
    >
      <span aria-hidden="true" className="grid h-14 place-items-center overflow-hidden rounded-[12px] bg-white">
        <span className="max-sm:scale-[0.8]">
          <ClassGlyph k={k} />
        </span>
      </span>
      <span>
        <strong className="block text-[22px] leading-tight tracking-[-0.3px] max-sm:text-xl">{c.name}</strong>
        <span className="text-[15px] opacity-85">{c.cardLine}</span>
      </span>
      <span
        aria-hidden="true"
        className="grid size-11 place-items-center rounded-pill border-2 border-ink transition-transform duration-200 ease-soft group-hover:rotate-45"
      >
        <ArrowUpRight size={16} />
      </span>
    </Link>
  );
}
