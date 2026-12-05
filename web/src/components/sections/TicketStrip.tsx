/*
 * Facts strip ("ticket") under the class-page hero: 4 cells with dashed
 * dividers inside a 3px plum outline, the last cell on cream.
 * 4 columns → 2 under 900px → 1 under 560px (design CSS).
 * Fees may appear here ONLY on the 10 class pages (CLAUDE.md, BUILD-BRIEF §7).
 */
export type TicketItem = { label: string; value: string };

export function TicketStrip({ items, className = "" }: { items: readonly TicketItem[]; className?: string }) {
  const last = items.length - 1;
  return (
    <dl
      className={`m-0 grid grid-cols-4 overflow-hidden rounded-md border-3 border-ink max-md:grid-cols-2 max-sm:grid-cols-1 ${className}`}
    >
      {items.map((item, i) => (
        <div
          key={item.label}
          className={[
            "border-dashed border-dash px-[26px] py-[22px]",
            i === last ? "bg-cream-tint" : "border-r-2",
            // 2 columns: no right border on the right-hand cells; dashed line under the first row
            i % 2 === 1 ? "max-md:border-r-0" : "",
            i < 2 ? "max-md:border-b-2" : "",
            // 1 column: dashed line under every cell except the last
            "max-sm:border-r-0",
            i !== last ? "max-sm:border-b-2" : "",
          ].join(" ")}
        >
          <dt className="text-[15px] text-muted">{item.label}</dt>
          <dd className="mt-1 text-2xl font-bold tracking-[-0.4px] max-sm:text-[22px]">
            {item.value.startsWith("[") ? <span className="text-placeholder-flag">{item.value}</span> : item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
