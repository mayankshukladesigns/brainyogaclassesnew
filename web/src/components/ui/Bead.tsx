import { beadBg, type BeadColour } from "@/content/classes";

/*
 * The design's bead: a flat colour circle with a soft inner shadow
 * (box-shadow: inset -5px -5px 0 rgba(42,23,68,.12)). Decorative.
 */
type BeadProps = {
  colour: BeadColour;
  /** Size as a Tailwind size class, e.g. "size-9". */
  className?: string;
};

export function Bead({ colour, className = "size-9" }: BeadProps) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block flex-none rounded-pill shadow-bead ${beadBg[colour]} ${className}`}
    />
  );
}
