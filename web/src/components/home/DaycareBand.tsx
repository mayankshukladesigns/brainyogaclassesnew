import { PillButton } from "@/components/ui/PillButton";

/* Daycare teaser band (Main.dc.html "DAYCARE"). */
export function DaycareBand() {
  return (
    <section id="daycare" className="px-(--gutter) pt-24 max-md:pt-20">
      <div className="mx-auto flex max-w-site flex-wrap items-center gap-x-10 gap-y-6 rounded-lg border-3 border-ink px-10 py-9 max-md:p-7 max-sm:p-[22px]">
        <div className="flex-[1_1_420px] max-sm:flex-[1_1_100%]">
          <h2 className="text-[36px] font-extrabold tracking-[-1px] max-sm:text-[28px]">
            Working late? Daycare runs every day.
          </h2>
          <p className="mt-2.5 mb-0 text-lg leading-normal text-text">
            Homework help, meals, rest and activities in a safe space after school.
          </p>
        </div>
        <PillButton href="/daycare" tone="mint">
          See daycare
        </PillButton>
      </div>
    </section>
  );
}
