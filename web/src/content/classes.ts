/*
 * The 10 classes. Slugs are the live site's URLs and must not change.
 * Names, age labels, colours and card lines come from the approved design
 * (design-handoff/generators/blocks.py). Phase 4 adds the full class-page content.
 */

/** Bead colours a class can use (Tailwind colour names from the design tokens). */
export type BeadColour = "coral" | "lavender" | "butter" | "mint" | "sky" | "peach";

export type ClassKey =
  | "abacus"
  | "vedic"
  | "hindi"
  | "handwriting"
  | "speaking"
  | "tuition"
  | "english"
  | "art"
  | "personality"
  | "calligraphy";

export type ClassInfo = {
  key: ClassKey;
  slug: string;
  name: string;
  /** Short age label used on chips and cards, e.g. "Ages 4 to 10". */
  ageLabel: string;
  colour: BeadColour;
  /** One line under the name on related-class cards. */
  cardLine: string;
};

export const classes: readonly ClassInfo[] = [
  { key: "abacus", slug: "abacus-classes", name: "Abacus", ageLabel: "Ages 4 to 10", colour: "lavender", cardLine: "Faster mental maths, ages 4 to 10" },
  { key: "vedic", slug: "vedic-maths-classes", name: "Vedic Maths", ageLabel: "Ages 12+", colour: "butter", cardLine: "Speed and accuracy, 12+ yrs" },
  { key: "hindi", slug: "hindi-classes", name: "Hindi", ageLabel: "Ages 5 to adults", colour: "coral", cardLine: "Read, write and understand, 5+ yrs" },
  { key: "handwriting", slug: "handwriting-improvement-classes", name: "Handwriting Improvement", ageLabel: "Ages 5+", colour: "mint", cardLine: "Neat, clear writing, 5+ yrs" },
  { key: "speaking", slug: "public-speaking-classes", name: "Public Speaking", ageLabel: "Ages 6+", colour: "butter", cardLine: "Speak up with confidence, 6+ yrs" },
  { key: "tuition", slug: "tuition-classes", name: "Tuition", ageLabel: "Class I to X", colour: "sky", cardLine: "School support, Class I to X" },
  { key: "english", slug: "spoken-english-classes", name: "Spoken English", ageLabel: "Ages 6+", colour: "mint", cardLine: "Speak without hesitation, 6+ yrs" },
  { key: "art", slug: "art-and-craft-classes", name: "Art & Craft", ageLabel: "Ages 5+", colour: "mint", cardLine: "Drawing and painting, 5+ yrs" },
  { key: "personality", slug: "personality-development-classes", name: "Personality Development", ageLabel: "Ages 6+", colour: "lavender", cardLine: "Confidence in real life, 6+ yrs" },
  { key: "calligraphy", slug: "calligraphy-classes", name: "Calligraphy", ageLabel: "Ages 7+", colour: "lavender", cardLine: "Beautiful lettering, 7+ yrs" },
];

export const classPaths: readonly string[] = classes.map((c) => `/${c.slug}`);

export function getClass(key: ClassKey): ClassInfo {
  const found = classes.find((c) => c.key === key);
  if (!found) throw new Error(`Unknown class: ${key}`);
  return found;
}

/*
 * Static class maps so Tailwind can see every class name at build time
 * (never build class names from strings at runtime).
 */
export const beadBg: Record<BeadColour, string> = {
  coral: "bg-coral",
  lavender: "bg-lavender",
  butter: "bg-butter",
  mint: "bg-mint",
  sky: "bg-sky",
  peach: "bg-peach",
};

export const tintBg: Record<BeadColour, string> = {
  coral: "bg-coral-tint",
  lavender: "bg-lavender-tint",
  butter: "bg-butter-tint",
  mint: "bg-mint-tint",
  sky: "bg-sky-tint",
  peach: "bg-cream-tint",
};

/** 2px inner ring in the bead colour (review bubbles). */
export const beadRing: Record<BeadColour, string> = {
  coral: "shadow-[inset_0_0_0_2px_var(--coral)]",
  lavender: "shadow-[inset_0_0_0_2px_var(--lavender)]",
  butter: "shadow-[inset_0_0_0_2px_var(--butter)]",
  mint: "shadow-[inset_0_0_0_2px_var(--mint)]",
  sky: "shadow-[inset_0_0_0_2px_var(--sky)]",
  peach: "shadow-[inset_0_0_0_2px_var(--peach)]",
};
