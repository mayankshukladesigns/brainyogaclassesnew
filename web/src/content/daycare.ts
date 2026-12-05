import type { BeadColour } from "./classes";
import type { Faq } from "./class-pages";
import { sharedFaq } from "./class-pages";

/*
 * Daycare page (/daycare) content, from Daycare.dc.html and
 * design-handoff/generators/daycare.py. NO PRICES: daycare timings, age groups
 * and fees are not published; parents are asked to call or WhatsApp.
 */

export const daycareMeta = {
  title: "Daycare for Kids in Raj Nagar Extension, Ghaziabad | Brain Yoga Classes",
  /** The live page's meta description, word for word. */
  description:
    "After-school daycare at Brain Yoga Classes, Raj Nagar Extension: study time, homework support, meals, rest and activities in a caring, screen-free space.",
} as const;

export const daycareFacts: readonly string[] = [
  "Available daily",
  "Meals & rest included",
  "Homework support",
  "Raj Nagar Extension, Ghaziabad",
];

export type DaycareTile = {
  key: "study" | "meals" | "rest" | "activities" | "class";
  title: string;
  text: string;
  colour: BeadColour;
};

export const daycareTiles: readonly DaycareTile[] = [
  { key: "study", title: "Study time", text: "With help on regular school homework", colour: "sky" },
  { key: "meals", title: "Meals", text: "And healthy eating habits", colour: "butter" },
  { key: "rest", title: "Rest", text: "And proper care through the day", colour: "lavender" },
  { key: "activities", title: "Activities", text: "That keep minds and bodies active", colour: "mint" },
  {
    key: "class",
    title: "Add a class",
    text: "Join any program, like Abacus, Handwriting or Spoken English, alongside daycare",
    colour: "coral",
  },
];

export const daycareReview = {
  quote:
    "The daycare facility is really helpful for us as working parents. My son never used to eat fruits at home, but here Sumaan ma’am made him habitual of eating healthy snacks daily. Big relief for us.",
  name: "Anjali Mehra",
  role: "Daycare parent",
  initials: "AM",
} as const;

export const daycareFaqs: readonly Faq[] = [
  { q: "Is daycare available daily?", a: "Yes, daycare is available with study time, meals, rest and proper care." },
  sharedFaq.homework,
  {
    q: "What are the daycare timings, age groups and fees?",
    a: "Call or WhatsApp us for current daycare timings, age groups and fees, or book a visit to see the space for yourself.",
  },
  {
    q: "Can my child join a class while in daycare?",
    a: "Yes. Children in daycare can join any Brain Yoga program, such as Abacus, Handwriting or Spoken English, alongside daycare.",
  },
];

/** Age range the daycare visit form accepts (from the design's form). */
export const DAYCARE_AGE: readonly [number, number] = [2, 14];
