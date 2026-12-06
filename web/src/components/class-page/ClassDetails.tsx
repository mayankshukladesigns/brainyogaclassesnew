import type { ReactNode } from "react";
import { Review } from "@/components/sections/Review";
import type { ClassPage } from "@/content/class-pages";
import { getClass, tintBg } from "@/content/classes";
import { Hours } from "@/components/ui/Hours";

/*
 * "Course details" table (the second and last place a fee may appear) beside
 * either a parent review or, for classes without one, "Inside a class".
 * Batch timings per class aren't known, so the last row gives the centre hours;
 * the FAQ explains that parents pick a batch that fits around school.
 */
const insideBead = ["bg-coral", "bg-lavender", "bg-mint", "bg-butter"] as const;

export function ClassDetails({ page }: { page: ClassPage }) {
  const c = getClass(page.key);
  const rows: { label: string; value: ReactNode }[] = [...page.details, { label: "Centre hours", value: <Hours /> }];
  return (
    <section className="px-(--gutter) pb-(--section-y) max-md:pb-20">
      <div className="mx-auto grid max-w-site grid-cols-2 items-start gap-10 max-md:grid-cols-1">
        <div className="rounded-md border-3 border-ink px-[34px] py-8 max-sm:px-[22px] max-sm:py-6">
          <h2 className="mb-3 text-[34px] font-extrabold tracking-[-1px] max-sm:text-[28px]">Course details</h2>
          <table className="w-full border-collapse text-[17px]">
            <tbody>
              {rows.map((row, i) => {
                const last = i === rows.length - 1;
                const border = last ? "" : i === rows.length - 2 ? "border-b-2 border-dashed border-dash" : "border-b border-divider";
                return (
                  <tr key={row.label} className={border}>
                    <th scope="row" className="w-[44%] py-4 pr-3 text-left align-top font-medium text-muted">
                      {row.label}
                    </th>
                    <td className={`py-4 font-bold ${typeof row.value === "string" && row.value.startsWith("[") ? "text-placeholder-flag" : ""}`}>{row.value}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p className="mt-[18px] mb-0 text-[15px] text-muted">
            Free demo class first. Fees are paid only after you decide to join.
          </p>
        </div>

        {page.side.type === "review" ? (
          <div className="pt-2">
            <Review
              quote={page.side.review.quote}
              name={page.side.review.name}
              role={page.side.review.role}
              initials={page.side.review.initials}
              initialsColour={page.side.review.initialsColour}
              colour={c.colour}
            />
          </div>
        ) : (
          <div className={`rounded-lg px-[34px] py-8 max-sm:px-[22px] max-sm:py-6 ${tintBg[c.colour]}`}>
            <h2 className="mb-1.5 text-[30px] font-extrabold tracking-[-0.8px] max-sm:text-[26px]">Inside a class</h2>
            <p className="mt-0 mb-5 text-[17px] text-text">What your child actually does, step by step:</p>
            <ol className="m-0 grid list-none gap-3.5 p-0 text-[19px] font-semibold max-sm:text-lg">
              {page.side.items.map((item, i) => (
                <li key={item} className="flex items-center gap-3.5">
                  <span
                    aria-hidden="true"
                    className={`size-[30px] flex-none rounded-pill shadow-[inset_-4px_-4px_0_rgba(42,23,68,.12)] ${insideBead[i % insideBead.length]}`}
                  />
                  {item}
                </li>
              ))}
            </ol>
            <p aria-hidden="true" className="mt-[22px] mb-0 inline-block rotate-[-2deg] font-hand text-[22px] text-red-ink">
              we do not rush
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
