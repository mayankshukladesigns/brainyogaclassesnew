import { Stars } from "@/components/ui/Stars";
import { beadBg, beadRing, tintBg, type BeadColour } from "@/content/classes";

/*
 * Parent review: speech bubble (tint fill + 2px bead-colour ring, flat
 * bottom-left corner) with five plum stars, then who said it.
 * `initials` adds the round initials bead used on class pages.
 * The founder is always "Sumaan Rastogi" / "Sumaan ma’am" in quotes.
 */
type ReviewProps = {
  quote: string;
  name: string;
  role: string;
  colour?: BeadColour;
  initials?: string;
  className?: string;
};

export function Review({ quote, name, role, colour = "lavender", initials, className = "" }: ReviewProps) {
  return (
    <figure className={`m-0 ${className}`}>
      <blockquote
        className={`relative m-0 rounded-[32px_32px_32px_6px] px-[34px] py-8 text-[22px] leading-[1.45] font-medium max-sm:px-6 max-sm:py-6 max-sm:text-xl ${tintBg[colour]} ${beadRing[colour]}`}
      >
        <div className="mb-3">
          <Stars />
        </div>
        <p className="m-0">{quote}</p>
      </blockquote>
      {initials ? (
        <figcaption className="mt-4 ml-1.5 flex items-center gap-3">
          <span
            aria-hidden="true"
            className={`grid size-11 flex-none place-items-center rounded-pill font-extrabold ${beadBg[colour]}`}
          >
            {initials}
          </span>
          <span className="text-[15px] text-text">
            <strong className="block text-[17px] text-ink">{name}</strong>
            {role}
          </span>
        </figcaption>
      ) : (
        <figcaption className="mt-3.5 ml-2 text-[15px] text-text">
          <strong className="text-ink">{name}</strong>, {role}
        </figcaption>
      )}
    </figure>
  );
}
