import type { ClassKey } from "./classes";
import type { Faq } from "./class-pages";

/*
 * Programs page (/programs) content, from Programs.dc.html and
 * design-handoff/generators/programs.py. NO PRICES on this page — fees live
 * only on the 10 class pages ("Fees, timings and batch details are on each
 * class’s own page").
 */

export type ProgramCard = {
  key: ClassKey;
  /** The card's longer name (the live Programs page's). */
  name: string;
  ageLabel: string;
  /** Ages the class fits in the age finder; 99 = no upper limit. */
  minAge: number;
  maxAge: number;
  /** The live Programs page's one-line description, word for word. */
  description: string;
  /** Illustration panel background (Tailwind class from the tokens). */
  tint: string;
};

export const programCards: Record<ClassKey, ProgramCard> = {
  abacus: {
    key: "abacus",
    name: "Abacus Training",
    ageLabel: "Ages 4 to 10",
    minAge: 4,
    maxAge: 10,
    description: "Improve concentration, faster calculation skills, and stronger memory from an early age.",
    tint: "bg-coral-tint",
  },
  vedic: {
    key: "vedic",
    name: "Vedic Maths",
    ageLabel: "Ages 12+",
    minAge: 12,
    maxAge: 99,
    description: "Ancient Indian techniques that help solve complex calculations quickly without lengthy steps.",
    tint: "bg-butter-tint",
  },
  tuition: {
    key: "tuition",
    name: "Tuition Classes",
    ageLabel: "Class I to X",
    minAge: 6,
    maxAge: 16,
    description: "Individual attention for every child. We explain concepts until they are fully understood.",
    tint: "bg-sky-tint",
  },
  handwriting: {
    key: "handwriting",
    name: "Handwriting Improvement",
    ageLabel: "Ages 5+",
    minAge: 5,
    maxAge: 99,
    description: "Learn how letters should sit on the line, how much space to leave, and write clearly.",
    tint: "bg-paper",
  },
  calligraphy: {
    key: "calligraphy",
    name: "Calligraphy",
    ageLabel: "Ages 7+",
    minAge: 7,
    maxAge: 99,
    description: "Developing discipline, attention, and creativity while learning beautiful lettering styles.",
    tint: "bg-lavender-tint",
  },
  hindi: {
    key: "hindi",
    name: "Hindi Classes",
    ageLabel: "Ages 5 to adults",
    minAge: 5,
    maxAge: 99,
    description: "We teach Hindi in a way that feels simple and natural. Read, write, and understand step by step.",
    tint: "bg-coral-tint",
  },
  english: {
    key: "english",
    name: "Spoken English",
    ageLabel: "Ages 6+",
    minAge: 6,
    maxAge: 99,
    description: "Learn and understand how to use the English language naturally in daily life without mistakes.",
    tint: "bg-mint-tint",
  },
  speaking: {
    key: "speaking",
    name: "Public Speaking",
    ageLabel: "Ages 6+",
    minAge: 6,
    maxAge: 99,
    description: "Helping children speak normally and confidently in everyday situations and on stage.",
    tint: "bg-butter-tint",
  },
  personality: {
    key: "personality",
    name: "Personality Development",
    ageLabel: "Ages 6+",
    minAge: 6,
    maxAge: 99,
    description: "Focus on daily behaviour, communication, and thinking to become more confident in real life.",
    tint: "bg-lavender-tint",
  },
  art: {
    key: "art",
    name: "Art & Craft / Painting",
    ageLabel: "Ages 5+",
    minAge: 5,
    maxAge: 99,
    description: "Develop thinking, imagination, and expression through structured drawing and coloring.",
    tint: "bg-mint-tint",
  },
};

export type ProgramGroup = {
  id: string;
  title: string;
  intro: string;
  /** Kalam note under the intro. */
  note: string;
  keys: readonly ClassKey[];
  /** The last card spans both columns (odd-sized groups). */
  wideLast: boolean;
};

export const programGroups: readonly ProgramGroup[] = [
  {
    id: "g-maths",
    title: "Maths and memory",
    intro:
      "For children who count on their fingers, get stuck on tables, or simply want to get faster and more sure of their answers.",
    note: "Abacus starts at age 4",
    keys: ["abacus", "vedic", "tuition"],
    wideLast: true,
  },
  {
    id: "g-lang",
    title: "Reading, writing and language",
    intro: "For neat notebooks, fluent Hindi and English your child can speak without a second thought.",
    note: "handwriting and calligraphy are separate courses",
    keys: ["handwriting", "calligraphy", "hindi", "english"],
    wideLast: false,
  },
  {
    id: "g-conf",
    title: "Confidence and creativity",
    intro: "For the child who knows the answer but won’t raise a hand, and the one who is always drawing.",
    note: "great alongside a maths class",
    keys: ["speaking", "personality", "art"],
    wideLast: true,
  },
];

/** Age finder beads: 3 stands for "under 4", 16 for "16 or older". */
export const FINDER_MIN = 3;
export const FINDER_MAX = 16;

export const programFaqs: readonly Faq[] = [
  {
    q: "Are handwriting and calligraphy taught separately?",
    a: "Yes, handwriting and calligraphy are different courses and are taught with proper practice.",
  },
  {
    q: "Can my child join more than one course at the same time?",
    a: "Yes, students can join multiple classes like tuition, abacus or handwriting together.",
  },
  { q: "Do you teach tricks for faster calculation?", a: "Yes, both Abacus and Vedic Maths classes help improve speed and accuracy." },
  {
    q: "Are the classes helpful for competitive exams?",
    a: "Yes, Vedic Maths and English are available for students preparing to appear in competitive exams.",
  },
  { q: "In which language are classes taught?", a: "Classes are taught in simple Hindi and English for easy understanding." },
  { q: "Do you give extra practice for difficult subjects?", a: "Yes, extra practice is given so students can understand topics better." },
  {
    q: "Are classes only for studies or for skill development also?",
    a: "Both academic subjects and skill-based programs are available for overall development.",
  },
];

export const programsMeta = {
  title: "Classes for Kids in Raj Nagar Extension — Programs | Brain Yoga Classes",
  /** The live page's meta description, word for word. */
  description:
    "Explore Abacus, Vedic Maths, Hindi, Handwriting Improvement, Public Speaking, Tuition, Spoken English, Art & Craft, Personality Development and Calligraphy classes for kids in Raj Nagar Extension, Ghaziabad.",
  lede: "Discover courses designed to unlock your child’s true potential. Abacus, Vedic Maths, Hindi, Handwriting, Public Speaking, Tuition, Spoken English, Art & Craft, Personality Development and Calligraphy, all at one centre in Raj Nagar Extension, Ghaziabad.",
} as const;
