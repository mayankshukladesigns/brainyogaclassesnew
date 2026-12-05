import { beadBg } from "@/content/classes";
import { fullStory, fullStoryMinutes, reasons, storyChapters } from "@/content/about";
import { ChevronDown, NotebookArt } from "./AboutArt";

/*
 * "Read our full story" (About.dc.html): a native <details>, closed by default.
 * The live about.html text stays in the page's HTML for search engines and works
 * without JavaScript; keyboard and screen readers get the built-in behaviour.
 */
function Chapter({ n, title, first = false }: { n: number; title: string; first?: boolean }) {
  return (
    <h3
      className={`mb-3.5 flex items-center gap-3.5 text-[26px] leading-tight font-extrabold tracking-[-0.5px] text-ink max-sm:text-[22px] ${first ? "mt-0" : "mt-11"}`}
    >
      <span
        aria-hidden="true"
        className={`grid size-[38px] flex-none place-items-center rounded-pill text-base shadow-[inset_-4px_-4px_0_rgba(42,23,68,0.12)] ${beadBg[storyChapters[n - 1].colour]}`}
      >
        {n}
      </span>
      {title}
    </h3>
  );
}

const paras = (list: readonly string[]) =>
  list.map((p) => (
    <p key={p.slice(0, 40)} className="mt-0 mb-3.5">
      {p}
    </p>
  ));

export function FullStory() {
  return (
    <section className="px-(--gutter) pb-(--section-y) max-md:pb-20">
      <details className="group mx-auto max-w-site rounded-lg border-3 border-ink bg-white">
        <summary className="grid cursor-pointer list-none grid-cols-[200px_minmax(0,1fr)_250px] items-center gap-11 rounded-[30px] py-8 pr-11 pl-8 focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-focus max-lg:grid-cols-[150px_minmax(0,1fr)] max-lg:gap-8 max-[620px]:grid-cols-1 max-[620px]:gap-5 max-[620px]:px-5 max-[620px]:py-6 [&::-webkit-details-marker]:hidden">
          <span className="block max-[620px]:hidden">
            <NotebookArt className="h-auto max-lg:w-[150px]" />
          </span>
          <span className="block min-w-0">
            <span className="block text-[36px] leading-[1.1] font-extrabold tracking-[-1px] max-sm:text-[28px]">
              Read our full story
            </span>
            <span className="mt-2.5 block max-w-[470px] text-[17.5px] leading-normal text-pretty text-text">
              How Brain Yoga began, what we believe and a note from Sumaan ma’am, in our own words. About{" "}
              {fullStoryMinutes} minutes to read.
            </span>
            <span className="mt-6 inline-flex min-h-14 items-center gap-3 rounded-pill bg-ink py-1.5 pr-1.5 pl-6 text-[17px] font-bold whitespace-nowrap text-white">
              <span className="group-open:hidden">Read the full story</span>
              <span className="hidden group-open:inline">Close the story</span>
              <span className="grid size-11 place-items-center rounded-pill bg-coral transition-transform duration-250 ease-soft group-open:rotate-180">
                <ChevronDown />
              </span>
            </span>
          </span>
          <span className="block self-stretch border-l-3 border-dashed border-[#D9CFEA] py-1.5 pl-8 max-lg:col-start-2 max-lg:border-t-3 max-lg:border-l-0 max-lg:pt-4 max-lg:pl-0 max-[620px]:col-start-1">
            <span className="mb-2.5 block text-[15px] font-semibold text-muted">Inside the story</span>
            {storyChapters.map((c, i) => (
              <span
                key={c.title}
                className={`flex items-center gap-3 py-[9px] text-[17px] font-semibold ${i > 0 ? "border-t-[1.5px] border-lavender-tint" : ""}`}
              >
                <span
                  aria-hidden="true"
                  className={`grid size-[30px] flex-none place-items-center rounded-pill text-sm font-extrabold shadow-[inset_-3px_-3px_0_rgba(42,23,68,0.12)] ${beadBg[c.colour]}`}
                >
                  {i + 1}
                </span>
                {c.title}
              </span>
            ))}
          </span>
        </summary>
        <div className="mx-10 border-t-3 border-dashed border-[#D9CFEA] pt-11 pb-12 pl-[244px] max-lg:pl-0 max-[620px]:mx-5">
          <div className="max-w-[720px] text-lg leading-[1.7] text-[#3E3352]">
            <Chapter n={1} title="Our story: who we are" first />
            {paras(fullStory.story)}
            <Chapter n={2} title="Our ideology" />
            {paras(fullStory.ideology)}
            <Chapter n={3} title="Meet the founder: Sumaan Rastogi" />
            {paras(fullStory.founder)}
            <Chapter n={4} title="Why choose us?" />
            {paras(fullStory.why)}
            {reasons.map((r) => (
              <div key={r.title}>
                <h4 className="mt-[22px] mb-2 text-[19px] font-bold text-ink">{r.title}</h4>
                {r.lead && <p className="mt-0 mb-3.5">{r.lead}</p>}
                <p className="mt-0 mb-3.5">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </details>
    </section>
  );
}
