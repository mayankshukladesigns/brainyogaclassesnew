/*
 * "Is it right for your child?" notebook: ruled blue lines, a red margin line
 * and Kalam ticks, from the class-page design.
 */
export function NotebookChecklist({ items, className = "" }: { items: readonly string[]; className?: string }) {
  return (
    <div
      className={`relative rounded-[6px] bg-paper py-3 pr-7 pl-[72px] shadow-[0_1px_0_#E8E1F2,0_18px_40px_-28px_rgba(42,23,68,.35)] max-sm:pr-4 max-sm:pl-14 ${className}`}
      style={{ backgroundImage: "repeating-linear-gradient(var(--paper) 0 47px, var(--rule-blue) 47px 48px)" }}
    >
      <span aria-hidden="true" className="absolute inset-y-0 left-[52px] w-0.5 bg-margin-red max-sm:left-9" />
      <ul className="m-0 list-none p-0 font-hand text-[23px] leading-[48px] max-sm:text-xl max-sm:leading-[48px]">
        {items.map((item) => (
          <li key={item} className="relative">
            <span aria-hidden="true" className="absolute -left-11 font-bold text-red-ink max-sm:-left-9">
              ✓
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
