import { Stars } from "@/components/ui/Stars";
import { beadBg, beadRing, tintBg, type BeadColour } from "@/content/classes";

/*
 * Parent review: speech bubble (tint fill + 2px bead-colour ring, one flat
 * corner as the "tail") with five plum stars, then who said it.
 * `initials` adds the round initials bead used on class pages.
 * `tail="right"` flips the flat corner and right-aligns the caption (homepage).
 * The founder is always "Sumaan Rastogi" / "Sumaan ma’am" in quotes.
 */
type ReviewProps = {
  quote: string;
  name: string;
  role: string;
  colour?: BeadColour;
  initials?: string;
  /** Bead colour behind the initials, when it differs from the bubble's (class pages). */
  initialsColour?: BeadColour;
  /** lg: 22px quote (featured); md: 20px quote. */
  size?: "lg" | "md";
  tail?: "left" | "right";
  className?: string;
};

const sizeClass = {
  lg: "px-[34px] py-8 text-[22px]",
  md: "px-[30px] py-7 text-xl",
} as const;

export function Review({
  quote,
  name,
  role,
  colour = "lavender",
  initials,
  initialsColour,
  size = "lg",
  tail = "left",
  className = "",
}: ReviewProps) {
  const corner = tail === "left" ? "rounded-[32px_32px_32px_6px]" : "rounded-[32px_32px_6px_32px]";
  return (
    <figure className={`m-0 ${className}`}>
      <blockquote
        className={`relative m-0 leading-[1.45] font-medium max-sm:px-6 max-sm:py-6 max-sm:text-xl ${corner} ${sizeClass[size]} ${tintBg[colour]} ${beadRing[colour]}`}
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
            className={`grid size-11 flex-none place-items-center rounded-pill font-extrabold ${beadBg[initialsColour ?? colour]}`}
          >
            {initials}
          </span>
          <span className="text-[15px] text-text">
            <strong className="block text-[17px] text-ink">{name}</strong>
            {role}
          </span>
        </figcaption>
      ) : (
        <figcaption className={`mt-3.5 text-[15px] text-text ${tail === "right" ? "mr-2 text-right" : "ml-2"}`}>
          <strong className="text-ink">{name}</strong>, {role}
        </figcaption>
      )}
    </figure>
  );
}
