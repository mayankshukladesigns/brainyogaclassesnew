import type { TicketItem } from "@/components/sections/TicketStrip";
import type { BeadColour, ClassKey } from "./classes";
import { photos, type Photo } from "./images";

/*
 * Content for the 10 class pages (one template: src/app/[class page]/…).
 * Source: the approved designs — ProgramAbacus.dc.html (hand-made) and
 * design-handoff/generators/classpage.py (the other nine: D, QUOTES, INSIDE,
 * STEPS titles/text) — plus the shared FAQ answers from generators/blocks.py,
 * which are the live FAQ page's answers. Titles and meta descriptions are the
 * live site's (website/*-classes.html), except Tuition's title (design).
 *
 * PRICES: these pages are the ONLY place fees may appear (ticket strip,
 * "Course details", meta description). Never copy a fee anywhere else.
 * Unknown values stay as visible placeholders: "[TIMINGS TO CONFIRM]".
 */

export type Faq = { q: string; a: string };

/** Live FAQ answers shared by several class pages (generators/blocks.py FAQ). */
const FAQ = {
  demo: { q: "Is there a free demo class?", a: "Yes, one demo class is available for all programs." },
  language: {
    q: "In which language are classes taught?",
    a: "Classes are taught in simple Hindi and English for easy understanding.",
  },
  multi: {
    q: "Can my child join more than one course?",
    a: "Yes, students can join multiple classes like tuition, abacus or handwriting together.",
  },
  timing: {
    q: "Can I choose my batch timing?",
    a: "Yes, you can choose timing depending on seat availability. Each program has different timings so students can join according to their school schedule.",
  },
  pace: {
    q: "What if my child cannot learn at the same speed as others?",
    a: "We keep small batches so every student gets personal attention and can learn at their own pace without any hurry.",
  },
  progress: {
    q: "How do you track student progress?",
    a: "We take weekly tests, assessments and give regular progress updates to parents to ensure proper improvement.",
  },
  batch: {
    q: "Are the batches small or large?",
    a: "All batches are small with limited students so individual attention is given to each child.",
  },
  tricks: {
    q: "Do you teach tricks for faster calculation?",
    a: "Yes, both Abacus and Vedic Maths classes help improve speed and accuracy.",
  },
  exams: {
    q: "Is it helpful for competitive exams?",
    a: "Yes, Vedic Maths and English are available for students preparing to appear in competitive exams.",
  },
  separate: {
    q: "Are handwriting and calligraphy taught separately?",
    a: "Yes, handwriting and calligraphy are different courses and are taught with proper practice.",
  },
  extra: {
    q: "Do you give extra practice for difficult subjects?",
    a: "Yes, extra practice is given so students can understand topics better.",
  },
  homework: {
    q: "Do you provide homework support?",
    a: "Yes, we help students with their regular school homework during both normal classes and daycare.",
  },
  skills: {
    q: "Are classes only for studies or for skill development also?",
    a: "Both academic subjects and skill-based programs are available for overall development.",
  },
} as const satisfies Record<string, Faq>;

export const sharedFaq = FAQ;

type Pair = { title: string; text: string };

export type ClassReview = {
  quote: string;
  name: string;
  role: string;
  initials: string;
  initialsColour: BeadColour;
};

export type ClassPage = {
  key: ClassKey;
  /** Full <title> (absolute). */
  title: string;
  /** Meta description: the live page's, word for word. */
  description: string;
  /** Small label above the h1, next to a bead in the class colour. */
  category: string;
  h1: string;
  /** The Abacus page's h1 is drawn larger (76px) than the other nine (68px). */
  h1Large?: boolean;
  lede: string;
  photo: Photo;
  /** CSS object-position for the arch photo. */
  position: string;
  sticker: readonly [string, string];
  ticket: readonly TicketItem[];
  how: { kicker: string; title: string };
  /** Illustrations live in components/class-page/StepArt.tsx, keyed by class. */
  steps: readonly [Pair, Pair, Pair];
  gains: readonly Pair[];
  right: readonly string[];
  /** Label before `best` under the notebook. */
  bestLabel: string;
  best: string;
  details: readonly TicketItem[];
  side: { type: "review"; review: ClassReview } | { type: "inside"; items: readonly string[] };
  faqs: readonly Faq[];
  related: readonly [ClassKey, ClassKey, ClassKey];
  /** Age range the class-page demo form accepts (from the design's form). */
  age: readonly [number, number];
  more: { title: string; subtitle: string };
};

const BATCH: TicketItem = { label: "Batch", value: "1 teacher : 5 kids" };
const WHO = "Who it’s for:";

export const classPages: Record<ClassKey, ClassPage> = {
  abacus: {
    key: "abacus",
    title: "Abacus Classes for Kids in Raj Nagar Extension, Ghaziabad | Brain Yoga Classes",
    description:
      "Improve concentration, faster calculation skills, and stronger memory from an early age. 4 to 10 Years, 2000/mo. Book a free demo class at Brain Yoga Classes, Raj Nagar Extension, Ghaziabad.",
    category: "Maths program",
    h1: "Abacus classes for sharper young minds",
    h1Large: true,
    lede: "Faster mental maths, better focus and stronger memory, built in the years when the brain learns fastest. Small-batch Abacus classes for kids aged 4 to 10 at Raj Nagar Extension, Ghaziabad.",
    photo: { ...photos.abacusKid, alt: "A young student solving abacus sums at Brain Yoga" },
    position: "50% 25%",
    sticker: ["No fingers, no calculator", "Sums solved in the mind"],
    ticket: [
      { label: "Age", value: "4–10 years" },
      { label: "Fee", value: "₹2,000 / month" },
      { label: "Class time", value: "12 hrs / month" },
      BATCH,
    ],
    how: { kicker: "How Abacus works, in three steps", title: "From beads in the hand to maths in the mind" },
    steps: [
      { title: "Learn with beads", text: "Children count and calculate by moving real beads on the abacus." },
      { title: "Picture the beads", text: "With practice, they see the abacus in their mind instead of on the table." },
      { title: "Solve in the head", text: "Sums are done mentally: quickly, accurately and with confidence." },
    ],
    gains: [
      { title: "Mental calculation", text: "Faster, more accurate maths" },
      { title: "Focus", text: "A longer attention span" },
      { title: "Confidence", text: "Maths stops feeling scary" },
      { title: "Logical thinking", text: "Clear, step-by-step reasoning" },
    ],
    right: [
      "Loses focus quickly or finds it hard to sit with one task",
      "Feels afraid of maths or avoids doing sums",
      "Still counts on fingers or reaches for a calculator",
    ],
    bestLabel: "Best age to start:",
    best: "early childhood, when strong learning habits form most easily.",
    details: [
      { label: "Age group", value: "4 to 10 years" },
      { label: "Duration", value: "2.5–3 months per level" },
      { label: "Class time", value: "12 hours a month" },
      { label: "Monthly fee", value: "₹2,000" },
      { label: "Registration", value: "₹750, one time" },
    ],
    side: {
      type: "review",
      review: {
        quote:
          "My son joined only for Abacus, but we saw such good improvement in focus that later we enrolled him in Vedic Maths also. The difference is clearly visible. Teachers really work on the basics.",
        name: "Priti Malhotra",
        role: "Parent, Abacus and Vedic Maths",
        initials: "PM",
        initialsColour: "butter",
      },
    },
    faqs: [
      {
        q: "Is my child the right age to start?",
        a: "Abacus is for ages 4 to 10. Early childhood is the best time to train the brain: habits of focus and fast thinking built now stay for life.",
      },
      {
        q: "Can my child join more than one course?",
        a: "Yes. Many students take Abacus with tuition or handwriting at the same time.",
      },
      {
        q: "What if my child learns slower than others?",
        a: "Batches are small, so every child gets personal attention and learns at their own pace, with free extra practice when needed.",
      },
      {
        q: "How will I know my child is improving?",
        a: "We take weekly tests and assessments and share regular progress updates with parents.",
      },
    ],
    related: ["vedic", "handwriting", "tuition"],
    age: [4, 10],
    more: {
      title: "Everything about our Abacus classes",
      subtitle: "Benefits, the right age, and why parents choose Brain Yoga",
    },
  },

  vedic: {
    key: "vedic",
    title: "Vedic Maths Classes for Kids in Raj Nagar Extension, Ghaziabad | Brain Yoga Classes",
    description:
      "Ancient Indian techniques that help solve complex calculations quickly without lengthy steps. 12+ Years, 2500/mo. Book a free demo class at Brain Yoga Classes, Raj Nagar Extension, Ghaziabad.",
    category: "Maths program",
    h1: "Vedic Maths classes for faster, surer maths",
    lede: "Ancient Indian techniques that help solve complex calculations quickly without lengthy steps. For school students and exam aspirants aged 12 and up, at Raj Nagar Extension, Ghaziabad.",
    photo: {
      src: "/images/classes/class-vedic-maths.webp",
      width: 426,
      height: 533,
      alt: "A teacher explaining Vedic Maths on the whiteboard to a small group of students",
    },
    position: "45% 30%",
    sticker: ["Solve in seconds", "Shortcuts, not long steps"],
    ticket: [
      { label: "Age", value: "12+ years" },
      { label: "Fee", value: "₹2,500 / month" },
      { label: "Duration", value: "2–3 months / level" },
      BATCH,
    ],
    how: { kicker: "How Vedic Maths works, in three steps", title: "From long steps to quick answers" },
    steps: [
      { title: "Learn the pattern", text: "Children learn the pattern behind a sum, instead of long steps to memorise." },
      { title: "Practise with worksheets", text: "Guided practice worksheets, with regular revision and progress tracking." },
      { title: "Solve in seconds", text: "Calculations that took minutes now take seconds, even under exam pressure." },
    ],
    gains: [
      { title: "Faster problem-solving", text: "Answers in seconds, not minutes" },
      { title: "Better exam results", text: "Fewer mistakes under pressure" },
      { title: "Confidence in maths", text: "Numbers stop feeling heavy" },
      { title: "Logical thinking", text: "A sharper, more active mind" },
    ],
    right: [
      "Loses marks because of slow calculations",
      "Finds maths methods long and confusing",
      "Is preparing for exams like UPSC, CSAT, SSC, Banking or NDA",
    ],
    bestLabel: WHO,
    best: "School students and anyone preparing for competitive exams where time and accuracy matter.",
    details: [
      { label: "Age group", value: "12+ years" },
      { label: "Duration", value: "2–3 months per level" },
      { label: "Monthly fee", value: "₹2,500" },
    ],
    side: {
      type: "review",
      review: {
        quote:
          "My son joined only for Abacus, but we saw such good improvement in focus that later we enrolled him in Vedic Maths also. The difference is clearly visible. Teachers really work on the basics.",
        name: "Priti Malhotra",
        role: "Parent, Abacus and Vedic Maths",
        initials: "PM",
        initialsColour: "butter",
      },
    },
    faqs: [FAQ.tricks, FAQ.exams, FAQ.demo, FAQ.language],
    related: ["abacus", "tuition", "english"],
    age: [12, 60],
    more: {
      title: "Everything about our Vedic Maths classes",
      subtitle: "How it helps, what your child gains and why parents choose Brain Yoga",
    },
  },

  hindi: {
    key: "hindi",
    title: "Hindi Classes for Kids in Raj Nagar Extension, Ghaziabad | Brain Yoga Classes",
    description:
      "We teach Hindi in a way that feels simple and natural. Read, write, and understand step by step. 5+ Years to Adults, 2000/mo. Book a free demo class at Brain Yoga Classes, Raj Nagar Extension, Ghaziabad.",
    category: "Language program",
    h1: "Hindi classes that make reading and writing feel natural",
    lede: "We teach Hindi in a way that feels simple and natural. Read, write, and understand step by step. For children aged 5 and up, and adults too, at Raj Nagar Extension, Ghaziabad.",
    photo: {
      src: "/images/classes/class-hindi.webp",
      width: 426,
      height: 533,
      alt: "A teacher holding up a Hindi letter card for her class",
    },
    position: "40% 30%",
    sticker: ["क से कमल", "Read, write, understand"],
    ticket: [
      { label: "Age", value: "5+ years to adults" },
      { label: "Fee", value: "₹2,000 / month" },
      { label: "Class time", value: "8 hrs / month" },
      BATCH,
    ],
    how: { kicker: "How our Hindi classes work", title: "Just like a child learns to speak" },
    steps: [
      { title: "Listen and speak", text: "Just like a child learns to speak, we begin with listening and talking." },
      { title: "Read step by step", text: "Letters, then words, then sentences, at your child’s own pace." },
      { title: "Write and understand", text: "Children write clearly without mistakes, and understand their school lessons." },
    ],
    gains: [
      { title: "Smooth reading", text: "Reads Hindi without stopping" },
      { title: "Clear writing", text: "Fewer matra and spelling mistakes" },
      { title: "School lessons", text: "Understands what is taught" },
      { title: "Confident speaking", text: "Speaks Hindi more fluently" },
    ],
    right: [
      "Finds it hard to read Hindi properly",
      "Makes mistakes while writing Hindi",
      "Struggles to understand Hindi lessons in school",
    ],
    bestLabel: WHO,
    best: "Any age from 5 years, including adults who want to read and write Hindi with confidence.",
    details: [
      { label: "Age group", value: "5+ years to adults" },
      { label: "Duration", value: "2–3 months per level" },
      { label: "Class time", value: "8 hours a month" },
      { label: "Monthly fee", value: "₹2,000" },
    ],
    side: {
      type: "review",
      review: {
        quote:
          "Hindi was always difficult for my daughter because of matra and spelling. With Sumaan ma’am’s help, she is now reading and writing much better and even speaks more fluently.",
        name: "Kavita Sharma",
        role: "Parent, Hindi",
        initials: "KS",
        initialsColour: "coral",
      },
    },
    faqs: [FAQ.language, FAQ.pace, FAQ.demo, FAQ.multi],
    related: ["english", "handwriting", "tuition"],
    age: [5, 80],
    more: {
      title: "Everything about our Hindi classes",
      subtitle: "Why it matters today and what makes our classes different",
    },
  },

  handwriting: {
    key: "handwriting",
    title: "Handwriting Improvement Classes for Kids in Raj Nagar Extension, Ghaziabad | Brain Yoga Classes",
    description:
      "Learn how letters should sit on the line, how much space to leave, and write clearly. 5+ Years, 2000/mo. Book a free demo class at Brain Yoga Classes, Raj Nagar Extension, Ghaziabad.",
    category: "Writing program",
    h1: "Handwriting classes for neat, readable writing",
    lede: "Learn how letters should sit on the line, how much space to leave, and write clearly. For children aged 5 and up, at Raj Nagar Extension, Ghaziabad.",
    photo: {
      src: "/images/classes/class-handwriting.webp",
      width: 426,
      height: 533,
      alt: "Children practising handwriting at a table with their teacher",
    },
    position: "40% 35%",
    sticker: ["Neat, even after", "a full page"],
    ticket: [
      { label: "Age", value: "5+ years" },
      { label: "Fee", value: "₹2,000 / month" },
      { label: "Duration", value: "1–2 months / level" },
      BATCH,
    ],
    how: { kicker: "How our handwriting classes work", title: "Not more writing. Better writing." },
    steps: [
      { title: "We observe first", text: "We watch how your child writes, to find where the mistake is and why." },
      { title: "Fix one thing at a time", text: "Spacing, letter formation or control: one fix at a time, on guided sheets." },
      { title: "Neat, even after a full page", text: "Children recheck their own writing, and neat work becomes a habit." },
    ],
    gains: [
      { title: "Readable writing", text: "Each letter clear and easy to read" },
      { title: "Neat notebooks", text: "Proper spacing between words" },
      { title: "Less pressure", text: "Writing feels easier, not rushed" },
      { title: "Control first", text: "Speed comes after control" },
    ],
    right: [
      "Knows the answer but loses marks on presentation",
      "Writes too big, too small, or presses too hard",
      "Writing gets messy as the page goes on",
    ],
    bestLabel: WHO,
    best: "From 5 years, before writing habits become fixed.",
    details: [
      { label: "Age group", value: "5+ years" },
      { label: "Duration", value: "1–2 months per level" },
      { label: "Monthly fee", value: "₹2,000" },
    ],
    side: {
      type: "review",
      review: {
        quote:
          "Joined handwriting class for my son even though his writing was okay, but now it is much neater. He even started calligraphy and learned a few basic styles.",
        name: "Kunal Jain",
        role: "Parent, Handwriting and Calligraphy",
        initials: "KJ",
        initialsColour: "mint",
      },
    },
    faqs: [FAQ.separate, FAQ.demo, FAQ.multi, FAQ.timing],
    related: ["calligraphy", "hindi", "tuition"],
    age: [5, 18],
    more: {
      title: "Everything about our handwriting classes",
      subtitle: "Why children lose marks, and how we fix it one step at a time",
    },
  },

  speaking: {
    key: "speaking",
    title: "Public Speaking Classes for Kids in Raj Nagar Extension, Ghaziabad | Brain Yoga Classes",
    description:
      "Helping children speak normally and confidently in everyday situations and on stage. 6+ Years, 2000 onwards. Book a free demo class at Brain Yoga Classes, Raj Nagar Extension, Ghaziabad.",
    category: "Confidence program",
    h1: "Public speaking classes for confident young voices",
    lede: "Helping children speak normally and confidently in everyday situations and on stage. For children aged 6 and up, at Raj Nagar Extension, Ghaziabad.",
    photo: {
      src: "/images/classes/class-public-speaking.webp",
      width: 426,
      height: 533,
      alt: "A girl speaking into a microphone in front of her classmates",
    },
    position: "45% 30%",
    sticker: ["Every child speaks", "in every session"],
    ticket: [
      { label: "Age", value: "6+ years" },
      { label: "Fee", value: "From ₹2,000" },
      { label: "Duration", value: "2–3 months" },
      BATCH,
    ],
    how: { kicker: "How our public speaking classes work", title: "From quiet in class to clear on stage" },
    steps: [
      { title: "Start with comfort", text: "Children talk about something they like and answer small questions." },
      { title: "Pairs, then groups", text: "Speaking in pairs before speaking in a group, and listening to others." },
      {
        title: "Present with confidence",
        text: "Short presentations, storytelling and topic-based speaking, with calm and clarity.",
      },
    ],
    gains: [
      { title: "A confident start", text: "Begins without hesitation" },
      { title: "Organised thoughts", text: "Knows what to say first" },
      { title: "Clear speech", text: "Others understand easily" },
      { title: "Calm nerves", text: "Stays calm while speaking" },
    ],
    right: [
      "Knows the answer at home but goes quiet in class",
      "Worries about forgetting words or others laughing",
      "Isn’t sure how to start speaking",
    ],
    bestLabel: WHO,
    best: "From 6 years, before the habit of staying quiet sets in.",
    details: [
      { label: "Age group", value: "6+ years" },
      { label: "Duration", value: "2 to 3 months" },
      { label: "Monthly fee", value: "From ₹2,000" },
    ],
    side: {
      type: "inside",
      items: [
        "Talking about something they like",
        "Answering small questions",
        "Speaking in pairs, then in a group",
        "Short presentations and storytelling",
      ],
    },
    faqs: [FAQ.demo, FAQ.pace, FAQ.multi, FAQ.language],
    related: ["personality", "english", "art"],
    age: [6, 18],
    more: {
      title: "Everything about our public speaking classes",
      subtitle: "Why children stay silent, and what we do in class",
    },
  },

  tuition: {
    key: "tuition",
    title: "Tuition Classes for Class I to X in Raj Nagar Extension, Ghaziabad | Brain Yoga Classes",
    description:
      "Individual attention for every child. We explain concepts until they are fully understood. Class I to X, 2000 - 3000/mo. Book a free demo class at Brain Yoga Classes, Raj Nagar Extension, Ghaziabad.",
    category: "School support",
    h1: "Tuition classes for Class I to X, taught until it’s understood",
    lede: "Individual attention for every child. We explain concepts until they are fully understood. All major subjects, Class I to X, at Raj Nagar Extension, Ghaziabad.",
    photo: {
      src: "/images/classes/class-tuition.webp",
      width: 426,
      height: 533,
      alt: "A teacher helping students with their notebooks during a tuition class",
    },
    position: "45% 35%",
    sticker: ["Doubts solved", "in every session"],
    ticket: [
      { label: "Classes", value: "I to X" },
      { label: "Fee", value: "₹2,000–3,000 / month" },
      { label: "Subjects", value: "All major subjects" },
      BATCH,
    ],
    how: { kicker: "How our tuition classes work", title: "Taught until it’s understood" },
    steps: [
      {
        title: "Explained until it’s clear",
        text: "Chapter-wise explanation of subjects, with basics first, before moving ahead.",
      },
      {
        title: "Doubts solved every session",
        text: "Children ask freely. Proper notes and homework support come with it.",
      },
      { title: "Tested and tracked", text: "Regular tests check understanding, and parents get regular updates." },
    ],
    gains: [
      { title: "Better marks", text: "Improved school performance" },
      { title: "Clear concepts", text: "Understands, not just memorises" },
      { title: "Exam confidence", text: "Less fear before tests" },
      { title: "Study habits", text: "Starts studying on their own" },
    ],
    right: [
      "Hesitates to ask doubts in class",
      "Is slowly falling behind in school",
      "Finishes homework but stays confused about concepts",
    ],
    bestLabel: WHO,
    best: "Any class from I to X, for every major subject.",
    details: [
      { label: "Classes", value: "Class I to X" },
      { label: "Subjects", value: "All major subjects" },
      { label: "Duration", value: "Ongoing" },
      { label: "Monthly fee", value: "₹2,000 to ₹3,000" },
    ],
    side: {
      type: "review",
      review: {
        quote:
          "My son joined for maths tuition here. Slowly, his interest came back; earlier he used to avoid doing sums. Now he sits on his own, which is a big change for us.",
        name: "Ruchi Sharma",
        role: "Parent, Tuition",
        initials: "RS",
        initialsColour: "sky",
      },
    },
    faqs: [FAQ.homework, FAQ.extra, FAQ.progress, FAQ.batch],
    related: ["vedic", "handwriting", "english"],
    age: [5, 16],
    more: {
      title: "Everything about our tuition classes",
      subtitle: "What is different, what students learn and what your child gains",
    },
  },

  english: {
    key: "english",
    title: "Spoken English Classes for Kids in Raj Nagar Extension, Ghaziabad | Brain Yoga Classes",
    description:
      "Learn and understand how to use the English language naturally in daily life without mistakes. 6+ Years, 2500/mo. Book a free demo class at Brain Yoga Classes, Raj Nagar Extension, Ghaziabad.",
    category: "Language program",
    h1: "Spoken English classes for children who understand but hesitate",
    lede: "Learn and understand how to use the English language naturally in daily life without mistakes. For children aged 6 and up, at Raj Nagar Extension, Ghaziabad.",
    photo: {
      src: "/images/classes/class-spoken-english.webp",
      width: 426,
      height: 533,
      alt: "A teacher leading a spoken English activity with her class",
    },
    position: "40% 30%",
    sticker: ["Speak, not just study", "Practice in real situations"],
    ticket: [
      { label: "Age", value: "6+ years" },
      { label: "Fee", value: "₹2,500 / month" },
      { label: "Duration", value: "2–3 months / level" },
      BATCH,
    ],
    how: { kicker: "How our spoken English classes work", title: "From understanding English to speaking it" },
    steps: [
      { title: "Speak a little every day", text: "Daily speaking activities in simple English, with correct pronunciation." },
      { title: "Role-play real life", text: "Conversations, group activities and role play from real situations." },
      {
        title: "Speak without hesitation",
        text: "Continuous correction and guidance, without pressure, until speaking feels natural.",
      },
    ],
    gains: [
      { title: "Confidence", text: "Speaks up in front of others" },
      { title: "Pronunciation", text: "Clear and fluent speech" },
      { title: "Vocabulary", text: "The right words, used well" },
      { title: "Communication", text: "In school and daily life" },
    ],
    right: [
      "Understands English but hesitates to speak",
      "Is afraid of making mistakes",
      "Writes well but rarely gets to speak",
    ],
    bestLabel: WHO,
    best: "From 6 years, when speaking habits are easiest to build.",
    details: [
      { label: "Age group", value: "6+ years" },
      { label: "Duration", value: "2–3 months per level" },
      { label: "Monthly fee", value: "₹2,500" },
    ],
    side: {
      type: "review",
      review: {
        quote:
          "My son used to fumble a lot while speaking English. We tried other spoken English classes also, but after almost a year, I can clearly see better pronunciation and confidence.",
        name: "Pooja Saini",
        role: "Parent, Spoken English",
        initials: "PS",
        initialsColour: "mint",
      },
    },
    faqs: [FAQ.exams, FAQ.language, FAQ.demo, FAQ.multi],
    related: ["speaking", "personality", "hindi"],
    age: [6, 18],
    more: {
      title: "Everything about our spoken English classes",
      subtitle: "What children learn, why they struggle and how we help",
    },
  },

  art: {
    key: "art",
    title: "Art & Craft Classes for Kids in Raj Nagar Extension, Ghaziabad | Brain Yoga Classes",
    description:
      "Develop thinking, imagination, and expression through structured drawing and coloring. 5+ Years, 2000 onwards. Book a free demo class at Brain Yoga Classes, Raj Nagar Extension, Ghaziabad.",
    category: "Creative program",
    h1: "Art & craft classes where children learn to really draw",
    lede: "Develop thinking, imagination, and expression through structured drawing and coloring. For children aged 5 and up, at Raj Nagar Extension, Ghaziabad.",
    photo: {
      src: "/images/classes/class-art-craft.webp",
      width: 320,
      height: 400,
      alt: "A girl painting a colourful landscape at her desk",
    },
    position: "50% 30%",
    sticker: ["Learn to draw,", "not just copy"],
    ticket: [
      { label: "Age", value: "5+ years" },
      { label: "Fee", value: "From ₹2,000" },
      { label: "Duration", value: "2–3 months" },
      BATCH,
    ],
    how: { kicker: "How our art classes work", title: "Learning to draw, not just to copy" },
    steps: [
      { title: "Shapes and structure", text: "Children start with shapes, structure and proportion." },
      { title: "Colour with technique", text: "Proper colouring technique, with different materials." },
      { title: "Their own ideas", text: "Children create their own ideas, instead of copying." },
    ],
    gains: [
      { title: "Drawing skills", text: "Shapes, proportion and detail" },
      { title: "Creative thinking", text: "Their own ideas on paper" },
      { title: "Focus", text: "Patience with one piece of work" },
      { title: "Curiosity", text: "Interest in learning new things" },
    ],
    right: [
      "Loves drawing but mostly copies",
      "Should learn properly, not just stay busy",
      "Enjoys colours and making things",
    ],
    bestLabel: WHO,
    best: "From 5 years, once a child can hold a pencil and crayon comfortably.",
    details: [
      { label: "Age group", value: "5+ years" },
      { label: "Duration", value: "2 to 3 months" },
      { label: "Monthly fee", value: "From ₹2,000" },
    ],
    side: {
      type: "inside",
      items: [
        "Understanding shapes and structure",
        "Drawing with proportion",
        "Colouring with proper technique",
        "Using different materials",
      ],
    },
    faqs: [FAQ.skills, FAQ.demo, FAQ.multi, FAQ.timing],
    related: ["calligraphy", "personality", "handwriting"],
    age: [5, 18],
    more: {
      title: "Everything about our art & craft classes",
      subtitle: "What is missing in most art classes, and what changes here",
    },
  },

  personality: {
    key: "personality",
    title: "Personality Development Classes for Kids in Raj Nagar Extension, Ghaziabad | Brain Yoga Classes",
    description:
      "Focus on daily behaviour, communication, and thinking to become more confident in real life. 6+ Years, 2000 onwards. Book a free demo class at Brain Yoga Classes, Raj Nagar Extension, Ghaziabad.",
    category: "Confidence program",
    h1: "Personality development classes for everyday confidence",
    lede: "Focus on daily behaviour, communication, and thinking to become more confident in real life. For children aged 6 and up, at Raj Nagar Extension, Ghaziabad.",
    photo: {
      src: "/images/classes/class-personality.webp",
      width: 320,
      height: 400,
      alt: "A teacher talking with a small group of children seated in a circle",
    },
    position: "40% 30%",
    sticker: ["Confidence,", "practised, not forced"],
    ticket: [
      { label: "Age", value: "6+ years" },
      { label: "Fee", value: "From ₹2,000" },
      { label: "Duration", value: "2–3 months" },
      BATCH,
    ],
    how: { kicker: "How our personality classes work", title: "Confidence that shows in everyday life" },
    steps: [
      {
        title: "Real-life situations",
        text: "How to greet, respond and talk to elders respectfully, practised in class.",
      },
      { title: "Discuss in groups", text: "Group discussions and speaking-and-response exercises." },
      {
        title: "Think, then respond",
        text: "Children learn to listen properly, think before reacting and build self-control.",
      },
    ],
    gains: [
      { title: "Clear responses", text: "Answers properly in class" },
      { title: "Balanced behaviour", text: "Thinks before reacting" },
      { title: "School confidence", text: "Speaks up without hesitation" },
      { title: "Responsibility", text: "More aware and responsible" },
    ],
    right: [
      "Is intelligent but unsure in social situations",
      "Hesitates to answer in class or talk to elders",
      "Finds it hard to say what they feel, or disagree politely",
    ],
    bestLabel: WHO,
    best: "From 6 years, when everyday habits are taking shape.",
    details: [
      { label: "Age group", value: "6+ years" },
      { label: "Duration", value: "2 to 3 months" },
      { label: "Monthly fee", value: "From ₹2,000" },
    ],
    side: {
      type: "review",
      review: {
        quote:
          "Very nice environment, small batches and proper attention. Along with studies they also work on personality development and speaking skills which I liked a lot.",
        name: "Rahul Bansal",
        role: "Parent",
        initials: "RB",
        initialsColour: "lavender",
      },
    },
    faqs: [FAQ.skills, FAQ.pace, FAQ.demo, FAQ.multi],
    related: ["speaking", "english", "art"],
    age: [6, 18],
    more: {
      title: "Everything about our personality development classes",
      subtitle: "What is missing in most children today, and our approach",
    },
  },

  calligraphy: {
    key: "calligraphy",
    title: "Calligraphy Classes for Kids in Raj Nagar Extension, Ghaziabad | Brain Yoga Classes",
    description:
      "Developing discipline, attention, and creativity while learning beautiful lettering styles. 7+ Years, 2000 onwards. Book a free demo class at Brain Yoga Classes, Raj Nagar Extension, Ghaziabad.",
    category: "Writing program",
    h1: "Calligraphy classes for calm, focused young writers",
    lede: "Developing discipline, attention, and creativity while learning beautiful lettering styles. For children aged 7 and up, at Raj Nagar Extension, Ghaziabad.",
    photo: {
      src: "/images/classes/class-calligraphy.webp",
      width: 340,
      height: 425,
      alt: "A girl writing in calligraphy in her practice book",
    },
    position: "40% 35%",
    sticker: ["Calm. Focused.", "Creative."],
    ticket: [
      { label: "Age", value: "7+ years" },
      { label: "Fee", value: "From ₹2,000" },
      { label: "Duration", value: "2–3 months" },
      BATCH,
    ],
    how: { kicker: "How our calligraphy classes work", title: "One style at a time, done well" },
    steps: [
      { title: "Hold the pen right", text: "Proper pen holding, the first habit every lesson builds on." },
      { title: "Strokes and patterns", text: "Basic strokes and patterns, practised until they are steady." },
      { title: "One style, done well", text: "Letter formation, spacing and alignment, one style at a time." },
    ],
    gains: [
      { title: "Control", text: "Steady hands, even strokes" },
      { title: "Focus and patience", text: "Calm attention to detail" },
      { title: "Organised work", text: "Cleaner notebooks and projects" },
      { title: "Creative writing", text: "A love for beautiful lettering" },
    ],
    right: [
      "Could use more patience and focus",
      "Enjoys writing and creative work",
      "Wants something meaningful beyond regular studies",
    ],
    bestLabel: WHO,
    best: "From 7 years, once handwriting basics are in place.",
    details: [
      { label: "Age group", value: "7+ years" },
      { label: "Duration", value: "2 to 3 months" },
      { label: "Monthly fee", value: "From ₹2,000" },
    ],
    side: {
      type: "inside",
      items: ["Proper pen holding", "Basic strokes and patterns", "Letter formation with consistency", "Spacing and alignment"],
    },
    faqs: [FAQ.separate, FAQ.demo, FAQ.multi, FAQ.timing],
    related: ["handwriting", "art", "personality"],
    age: [7, 18],
    more: {
      title: "Everything about our calligraphy classes",
      subtitle: "The common mistake in learning calligraphy, and what children learn",
    },
  },
};

/** The "how it works" section's doodles (generators/classpage.py). */
export function doodlesFor(key: ClassKey): "words" | "form" | "maths" {
  if (key === "hindi" || key === "english" || key === "speaking" || key === "personality") return "words";
  if (key === "handwriting" || key === "calligraphy" || key === "art") return "form";
  return "maths";
}

/** Rows of the "Course details" table: the class's details + the timings placeholder. */
export const TIMINGS_PLACEHOLDER = "[TIMINGS TO CONFIRM]";
