import { NotebookChecklist } from "@/components/sections/NotebookChecklist";
import { SectionHeading } from "@/components/sections/SectionHeading";
import type { ClassPage } from "@/content/class-pages";
import { getClass } from "@/content/classes";

/*
 * "What your child will gain" (4 bead rows) beside "Is <class> right for your
 * child?" (the ruled notebook with Kalam ticks) and who it's for.
 */
const gainBead = ["bg-coral", "bg-lavender", "bg-mint", "bg-butter"] as const;

export function ClassGains({ page }: { page: ClassPage }) {
  const c = getClass(page.key);
  return (
    <section className="px-(--gutter) py-(--section-y) max-md:py-20">
      <div className="mx-auto grid max-w-site grid-cols-2 items-start gap-16 max-md:grid-cols-1 max-md:gap-14">
        <div>
          <SectionHeading size={48} className="mb-7">
            What your child will gain
          </SectionHeading>
          <ul className="m-0 list-none border-t-2 border-ink p-0">
            {page.gains.map((g, i) => (
              <li key={g.title} className="grid grid-cols-[44px_1fr] items-center gap-4 border-b border-divider py-5">
                <span
                  aria-hidden="true"
                  className={`size-9 rounded-pill shadow-[inset_-4px_-4px_0_rgba(42,23,68,.12)] ${gainBead[i % gainBead.length]}`}
                />
                <span>
                  <strong className="block text-[22px] tracking-[-0.3px] max-sm:text-xl">{g.title}</strong>
                  <span className="text-[17px] text-text">{g.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <SectionHeading size={48} className="mb-3">
            Is {c.name} right for your child?
          </SectionHeading>
          <p className="mt-0 mb-5 text-lg text-text">It helps most when your child:</p>
          <NotebookChecklist items={page.right} />
          <p className="mt-[22px] mb-0 text-[17px] leading-[1.6] text-text">
            <strong className="text-ink">{page.bestLabel}</strong> {page.best}
          </p>
        </div>
      </div>
    </section>
  );
}
