import { site } from "@/content/site";

/*
 * /faqs questions, in three groups (live faqs.html, as in Faqs.dc.html /
 * generators/faqs.py). Wording is the live site's; don't add answers the
 * client hasn't given.
 */
export type FaqCategory = "student" | "parent" | "teacher";
export type FaqEntry = { id: string; cat: FaqCategory; q: string; a: string };

export const faqCategories: readonly { id: FaqCategory; label: string; tag: string }[] = [
  { id: "student", label: "For students", tag: "Students" },
  { id: "parent", label: "For parents", tag: "Parents" },
  { id: "teacher", label: "For teachers", tag: "Teachers" },
];

const student: readonly [string, string][] = [
  ["Are handwriting and calligraphy taught separately?", "Yes, handwriting and calligraphy are different courses and are taught with proper practice."],
  ["Can I join more than one course at the same time?", "Yes, students can join multiple classes like tuition, abacus or handwriting together."],
  ["Can I choose my batch timing?", "Yes, you can choose timing depending on seat availability."],
  ["Are classes held daily or weekly?", "Classes are held regularly as per the course schedule."],
  ["Do you give extra practice for difficult subjects?", "Yes, extra practice is given so students can understand topics better."],
  ["Do you teach tricks for faster calculation?", "Yes, both Abacus and Vedic maths classes help improve speed and accuracy."],
  ["In which language are classes taught?", "Classes are taught in simple Hindi and English for easy understanding."],
  [
    "Are the classes helpful for competitive exams?",
    "Yes, Vedic Maths and English are available for students preparing to appear in competitive exams.",
  ],
];

const parent: readonly [string, string][] = [
  ["Do you provide a demo class before admission?", "Yes, one demo class is available for all programs."],
  ["Are the batches small or large?", "All batches are small with limited students so individual attention is given to each child."],
  ["Is daycare available daily?", "Yes, daycare is available with study time, meals, rest and proper care."],
  [
    "Are there different timings for different classes?",
    "Yes, each program has different timings so students can join according to their school schedule.",
  ],
  [
    "Are classes only for studies or for skill development also?",
    "Both academic subjects and skill-based programs are available for overall development.",
  ],
  [
    "Do you provide homework support?",
    "Yes, we help students with their regular school homework during both normal classes and daycare.",
  ],
  [
    "Which age-group students can enroll in Brain Yoga Classes?",
    "Students aged 4+ years and above can enroll for Brain Yoga Classes programmes.",
  ],
  [
    "Do Brain Yoga Classes accept admissions throughout the year?",
    "Yes, we are open for admissions throughout the year depending on the batch’s seat availability.",
  ],
  [
    "How can I take admission?",
    `You can visit our centre, call/message on ${site.phoneDisplay} or email us at ${site.email}.`,
  ],
  [
    "What if my child cannot learn at the same speed as others?",
    "We keep small batches so every student gets personal attention and can learn at their own pace without any hurry.",
  ],
  [
    "How do you track student progress in class?",
    "We take weekly tests, assessments and give regular progress updates to parents to ensure proper improvement.",
  ],
];

const teacher: readonly [string, string][] = [
  [
    "Can interns or fresh graduates apply for teaching positions?",
    "Yes, interns and fresh graduates can apply if they have good subject knowledge and an interest in teaching.",
  ],
  [
    "How can I apply for a teaching position at Brain Yoga Classes?",
    `You can send your resume to our WhatsApp or email at ${site.email}.`,
  ],
  [
    "What qualities do you look for in teachers?",
    "We prefer calm, patient teachers who believe in practical and engaging teaching methods not rote learning.",
  ],
  ["Are flexible timings available for teachers?", "Yes, timings are flexible depending on batches and class schedule."],
  ["Is this an online or offline teaching job?", "All classes are conducted offline at our centre; there are no online classes."],
  ["Is there a dress code for teachers?", "No dress code, teachers can wear anything they are comfortable in."],
  [
    "Are holidays given on festivals?",
    "Yes, classes remain closed on major festivals like Diwali, Holi, Independence Day and others.",
  ],
  [
    "Do teachers get a week off?",
    "Saturday and Sunday are both off, but the schedule can change if the regular classes are missed.",
  ],
  ["Can teachers handle more than one course?", "Yes, teachers can take multiple classes if they are comfortable."],
  ["How will I know if there is a vacancy for teachers?", "You can send your resume via email and we will contact you if required."],
  ["Are teachers expected to handle small children also?", "Yes, teachers should be comfortable teaching different age groups."],
];

const tag = (cat: FaqCategory, list: readonly [string, string][]) =>
  list.map(([q, a], i) => ({ id: `${cat[0]}${i}`, cat, q, a }));

export const allFaqs: readonly FaqEntry[] = [...tag("student", student), ...tag("parent", parent), ...tag("teacher", teacher)];

export const faqsMeta = {
  title: "FAQs | Brain Yoga Classes, Raj Nagar Extension",
  description:
    "Have questions about our courses, admissions or class schedules? Find everything you need to know about Brain Yoga Classes before getting started.",
} as const;
