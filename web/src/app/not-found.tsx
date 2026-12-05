import type { Metadata } from "next";
import Link from "next/link";
import { PageTransition } from "@/components/layout/PageTransition";
import { GhostButton } from "@/components/ui/GhostButton";
import { PillButton } from "@/components/ui/PillButton";
import { classes } from "@/content/classes";

/*
 * 404 (NotFound.dc.html, generators/notfound.py): an abacus whose rods read
 * 4, 0, 4, three ways back, and every class. Next.js sends the 404 status and
 * adds noindex itself.
 */
export const metadata: Metadata = {
  title: { absolute: "Page not found | Brain Yoga Classes" },
  description: "Sorry, we couldn’t find that page. Try the home page, our programs or book a free demo.",
};

const ROWS = [
  { y: 64, n: 4, colour: "var(--coral)" },
  { y: 125, n: 0, colour: "var(--lavender)" },
  { y: 186, n: 4, colour: "var(--mint)" },
] as const;

function Abacus404() {
  return (
    <svg
      viewBox="0 0 560 250"
      role="img"
      aria-label="An abacus with its beads showing 4, 0 and 4"
      className="mx-auto block h-auto w-full max-w-[560px]"
    >
      <rect x="6" y="6" width="548" height="238" rx="24" fill="#FBF8FF" stroke="var(--ink)" strokeWidth="6" />
      {ROWS.map((r) => (
        <g key={r.y} stroke="var(--ink)" strokeWidth="2.5">
          <path d={`M14 ${r.y}h532`} strokeWidth="3" />
          {Array.from({ length: 9 - r.n }, (_, i) => (
            <circle key={`w${i}`} cx={520 - i * 34} cy={r.y} r="15" fill="#fff" />
          ))}
          {Array.from({ length: r.n }, (_, i) => (
            <circle key={`c${i}`} cx={40 + i * 34} cy={r.y} r="15" fill={r.colour} />
          ))}
        </g>
      ))}
    </svg>
  );
}

const chip =
  "inline-flex min-h-(--tap) items-center rounded-pill border-2 border-ink px-4 py-2 text-base font-semibold text-ink no-underline hover:bg-lavender-50 hover:text-ink";

export default function NotFound() {
  return (
    <PageTransition>
      <section className="px-(--gutter) pt-10 pb-[104px] max-md:pb-20">
        <div className="mx-auto grid max-w-site grid-cols-2 items-center gap-14 max-md:grid-cols-1 max-md:gap-10">
          <div>
            <p aria-hidden="true" className="m-0 inline-block rotate-[-3deg] font-hand text-[26px] text-red-ink">
              count the beads…
            </p>
            <h1 className="mt-2 mb-0 text-[84px] leading-[1.02] font-extrabold tracking-[-2.6px] max-md:text-[52px] max-md:tracking-[-1.6px] max-sm:text-[42px] max-sm:tracking-[-1.2px]">
              Page not found
            </h1>
            <p className="mt-5 mb-0 max-w-[480px] text-lead leading-[1.55] text-text max-sm:text-lg">
              Sorry, we couldn’t find that page. It may have moved. Try one of these:
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <PillButton href="/">Go to Home</PillButton>
              <GhostButton href="/programs">See Programs</GhostButton>
              <GhostButton href="/contact#book-demo">Book a Demo</GhostButton>
            </div>
          </div>
          <Abacus404 />
        </div>
        <div className="mx-auto mt-[72px] max-w-site border-t-2 border-ink pt-7 max-sm:mt-12">
          <h2 className="mt-0 mb-4 text-2xl font-extrabold tracking-[-0.4px]">Looking for a class?</h2>
          <ul className="m-0 flex list-none flex-wrap gap-2.5 p-0">
            {classes.map((c) => (
              <li key={c.key}>
                <Link href={`/${c.slug}`} className={chip}>
                  {c.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/daycare" className={chip}>
                Daycare
              </Link>
            </li>
          </ul>
        </div>
      </section>
    </PageTransition>
  );
}
