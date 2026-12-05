import { PageTransition } from "@/components/layout/PageTransition";

/*
 * TEMPORARY Phase 1 page: checks that tokens, fonts and Tailwind work.
 * Replaced by the real homepage (Main.dc.html) in Phase 3.
 */
export default function Home() {
  return (
    <PageTransition>
      <div className="mx-auto max-w-site px-(--gutter) py-(--section-y)">
        <h1 className="text-hero leading-(--lh-tight) font-extrabold tracking-(--track-hero) text-ink">
          After-school classes your child will look forward to
        </h1>
        <p className="mt-6 max-w-[60ch] text-lead text-text">
          Foundation check: Bricolage Grotesque body, plum ink, design tokens through Tailwind.
        </p>
        <p className="mt-4 font-hand text-2xl text-red-ink">the first class is free!</p>
        <ul className="mt-10 flex flex-wrap gap-3" aria-label="Bead colours">
          {["bg-coral", "bg-lavender", "bg-butter", "bg-mint", "bg-sky", "bg-peach"].map((c) => (
            <li key={c} className={`size-12 rounded-pill border-3 border-ink shadow-bead ${c}`} />
          ))}
        </ul>
      </div>
    </PageTransition>
  );
}
