import type { BeadColour } from "./classes";

/*
 * Homepage copy, word for word from the approved design (pages/Main.dc.html).
 * No prices on the homepage (BUILD-BRIEF: prices only on the 10 class pages).
 */

export const homeFaqs = [
  {
    q: "What is the right age to start abacus classes?",
    a: "Our Abacus class is for children aged 4 to 10. Early childhood is the best time to build focus and quick mental maths, so starting at 4 or 5 works well.",
  },
  {
    q: "Is the first class really free?",
    a: "Yes. Every class at Brain Yoga starts with one free demo, so your child can try it before you decide.",
  },
  {
    q: "Are classes taught in Hindi or English?",
    a: "Both. Teachers explain in simple Hindi and English so every child understands.",
  },
  {
    q: "Can my child join more than one class?",
    a: "Yes. Many children take Abacus with Tuition or Handwriting, at timings that fit around school.",
  },
  {
    q: "Is there daycare for working parents?",
    a: "Yes, daycare runs every day with study time, homework help, meals and rest.",
  },
  {
    q: "Where is Brain Yoga Classes in Raj Nagar Extension?",
    a: "We are at 3BA 610, 6th Floor, Tower 3, River Heights Society, Raj Nagar Extension, Ghaziabad 201003. All classes are held at the centre.",
  },
] as const;

export type HomeReview = { quote: string; name: string; role: string; colour: BeadColour };

export const homeReviews: readonly HomeReview[] = [
  {
    quote:
      "My son joined only for Abacus, but we saw such good improvement in focus that later we enrolled him in Vedic Maths also. The difference is clearly visible.",
    name: "Priti Malhotra",
    role: "Abacus and Vedic Maths parent",
    colour: "lavender",
  },
  {
    quote: "Earlier he used to avoid doing sums. Now he sits on his own, which is a big change for us.",
    name: "Ruchi Sharma",
    role: "Tuition parent",
    colour: "butter",
  },
  {
    quote:
      "My son used to fumble a lot while speaking English. We tried other spoken English classes also, but after almost a year, I can clearly see better pronunciation and confidence.",
    name: "Pooja Saini",
    role: "Spoken English parent",
    colour: "mint",
  },
];

export const startSteps = [
  { title: "Call or WhatsApp us", text: "Or fill in the short form. We reply within a day.", colour: "coral" },
  { title: "Come for a free demo", text: "Your child sits in a real class with us.", colour: "lavender" },
  { title: "Pick a class and a time", text: "Admissions are open all year.", colour: "butter" },
] as const satisfies readonly { title: string; text: string; colour: BeadColour }[];
