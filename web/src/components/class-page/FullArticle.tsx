import type { ArticleBlock } from "@/content/class-articles";

/*
 * "Everything about our … classes": the live site's full article, in a closed
 * native <details>. The text is in the HTML for search engines; people open it
 * if they want it. Works without JavaScript; the "+" turns 45° when open.
 */
export function FullArticle({
  title,
  subtitle,
  blocks,
}: {
  title: string;
  subtitle: string;
  blocks: readonly ArticleBlock[];
}) {
  return (
    <section className="px-(--gutter) pb-(--section-y) max-md:pb-20">
      <details className="group mx-auto max-w-site rounded-lg bg-lavender-50 px-10 max-md:px-6 max-sm:px-5">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-lg py-[30px] [&::-webkit-details-marker]:hidden">
          <span>
            <span className="block text-[30px] leading-tight font-extrabold tracking-[-0.8px] max-sm:text-2xl">{title}</span>
            <span className="mt-1 block text-[17px] text-text">{subtitle}</span>
          </span>
          <span
            aria-hidden="true"
            className="grid size-11 flex-none place-items-center rounded-pill bg-white text-[28px] leading-none transition-[rotate,background-color] duration-200 ease-soft group-open:rotate-45 group-open:bg-coral motion-reduce:transition-none"
          >
            +
          </span>
        </summary>
        <div className="max-w-[760px] pt-1 pb-10 text-lg leading-[1.7] text-[#3E3352]">
          {blocks.map((b, i) => {
            if (b.t === "h3") {
              return (
                <h3 key={i} className={`mb-2.5 text-2xl font-bold tracking-[-0.3px] ${i === 0 ? "mt-0" : "mt-7"}`}>
                  {b.text}
                </h3>
              );
            }
            if (b.t === "ul") {
              return (
                <ul key={i} className="mt-0 mb-4 list-disc pl-[22px]">
                  {b.items.map((item) => (
                    <li key={item} className="mb-1.5">
                      {item}
                    </li>
                  ))}
                </ul>
              );
            }
            return (
              <p key={i} className="mt-0 mb-3.5">
                {b.lead ? <strong>{b.lead} </strong> : null}
                {b.text}
              </p>
            );
          })}
        </div>
      </details>
    </section>
  );
}
