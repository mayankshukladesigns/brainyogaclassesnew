/*
 * The four blog articles (Blogs.dc.html, Blog*.dc.html). Article bodies are MDX in
 * src/content/blog/; the header text, card text, contents list and related classes live
 * here. Generated from the live pages by the Phase 6 content script; read times are the
 * design's (words / 200, rounded). URLs are the live ones (/blog-…).
 * Publish dates: the live articles show none, so these are assumed dates agreed
 * with Mayank on 6 Dec 2026 (newest first, all before the live-site backup).
 */
import { pageMetadata } from "@/lib/seo";
import type { BeadColour, ClassKey } from "./classes";

export type BlogKey = "memory" | "concentration" | "maths" | "english";

export type BlogPost = {
  key: BlogKey;
  slug: string;
  /** Short title on cards, breadcrumbs and "More articles". */
  card: string;
  excerpt: string;
  /** <title>; the meta description is `excerpt` (the live one). */
  title: string;
  h1: string;
  lede: string;
  colour: BeadColour;
  readMinutes: number;
  /** Publish date, YYYY-MM-DD (assumed, see above). */
  published: string;
  toc: readonly { id: string; text: string }[];
  related: readonly ClassKey[];
};

export const blogPosts: readonly BlogPost[] = [
  {
    key: "memory",
    slug: "blog-improve-memory-in-children",
    card: "How to improve memory in children",
    excerpt: "Here are some simple easy ways to improve memory and recall in children without pressure.",
    title: "How to Improve Memory in Children | Brain Yoga Classes Blog",
    h1: "Turn Weak Memory Into Strong Recall With The Right Learning Methods For Your Child",
    lede: "Does your child study but forget everything the next day? Do they revise again and again but still struggle to recall during tests? Do you feel they understand concepts but cannot remember them at the right time?",
    colour: "lavender",
    readMinutes: 4,
    published: "2026-11-04",
    toc: [
      { id: "why-do-children-forget-what-they-study", text: "Why do children forget what they study?" },
      { id: "is-repeated-studying-enough-to-improve-memory", text: "Is repeated studying enough to improve memory?" },
      { id: "what-problems-does-weak-memory-create", text: "What problems does weak memory create?" },
      { id: "can-memory-really-be-improved-naturally", text: "Can memory really be improved naturally?" },
      { id: "why-do-some-children-remember-faster-than-others", text: "Why do some children remember faster than others?" },
      { id: "this-is-where-most-parents-feel-stuck", text: "This is where most parents feel stuck" },
      { id: "how-can-brain-yoga-classes-improve-your-child-s-", text: "How can Brain Yoga Classes improve your child’s memory?" },
      { id: "what-makes-brain-yoga-different-from-other-coach", text: "What makes Brain Yoga different from other coaching centres?" },
      { id: "so-what-do-we-conclude", text: "So what do we conclude?" },
    ],
    related: ["abacus", "vedic"],
  },
  {
    key: "concentration",
    slug: "blog-improve-concentration-in-children",
    card: "How to improve concentration in children",
    excerpt: "Here are some simple easy ways to improve concentration and focus on children at home.",
    title: "How to Improve Concentration in Children | Brain Yoga Classes Blog",
    h1: "Turn Your Child’s Low Focus Into Sharp Concentration With The Right Training",
    lede: "Is your child unable to sit in one place for long? Do they start studying but get distracted within minutes? Do they forget what they just learnt or lose interest halfway?",
    colour: "butter",
    readMinutes: 4,
    published: "2026-10-14",
    toc: [
      { id: "why-do-children-struggle-with-focus-today", text: "Why do children struggle with focus today?" },
      { id: "is-it-really-a-problem-or-just-a-habit", text: "Is it really a problem or just a habit?" },
      { id: "what-problems-can-low-concentration-create", text: "What problems can low concentration create?" },
      { id: "so-what-actually-improves-concentration", text: "So what actually improves concentration?" },
      { id: "this-is-where-most-parents-get-stuck", text: "This is where most parents get stuck" },
      { id: "how-can-brain-yoga-classes-help-your-child", text: "How can Brain Yoga Classes help your child?" },
      { id: "what-makes-brain-yoga-different-from-other-centr", text: "What makes Brain Yoga different from other centres?" },
      { id: "so-what-do-we-conclude", text: "So what do we conclude?" },
    ],
    related: ["abacus", "handwriting"],
  },
  {
    key: "maths",
    slug: "blog-remove-fear-of-maths",
    card: "How to remove fear of maths in children",
    excerpt: "Here are some simple ways to help your child overcome fear of maths and build strong calculation skills.",
    title: "How to Remove Fear of Maths in Children | Brain Yoga Classes Blog",
    h1: "Make Numbers Easy And Build Strong Thinking Skills In Your Child With The Right Maths Approach",
    lede: "Does your child avoid maths practice or take too long to solve even simple sums? Do they get stuck in steps and lose interest halfway? Do you notice hesitation the moment numbers get bigger?",
    colour: "coral",
    readMinutes: 4,
    published: "2026-09-23",
    toc: [
      { id: "why-do-children-start-feeling-uncomfortable-with", text: "Why do children start feeling uncomfortable with maths?" },
      { id: "what-actually-makes-maths-feel-difficult", text: "What actually makes maths feel difficult?" },
      { id: "what-changes-when-the-approach-becomes-simple", text: "What changes when the approach becomes simple?" },
      { id: "can-maths-become-a-strong-area-for-your-child", text: "Can maths become a strong area for your child?" },
      { id: "what-does-a-strong-maths-foundation-actually-bui", text: "What does a strong maths foundation actually build?" },
      { id: "how-does-brain-yoga-classes-change-the-way-your-", text: "How does Brain Yoga Classes change the way your child learns maths?" },
      { id: "what-makes-this-approach-stand-out", text: "What makes this approach stand out?" },
      { id: "so-what-do-we-conclude", text: "So what do we conclude?" },
    ],
    related: ["vedic", "abacus"],
  },
  {
    key: "english",
    slug: "blog-teach-spoken-english-to-kids",
    card: "How to teach English to kids",
    excerpt: "Here are some simple easy tricks through which you could teach English to your kids.",
    title: "How to Teach Spoken English to Kids | Brain Yoga Classes Blog",
    h1: "Bridge The Gap Between Learning And Speaking With The Best Spoken English Classes For Your Child",
    lede: "You’ve probably seen this at home. Your child understands English, follows instructions, and manages written work well. But when it comes to speaking, they hesitate or avoid it. This creates confusion because the learning looks complete but the result is not visible in communication. The gap is not about intelligence or effort. It is about how the language is being used.",
    colour: "mint",
    readMinutes: 3,
    published: "2026-09-02",
    toc: [
      { id: "was-my-child-ever-taught-how-to-actually-speak-e", text: "Was my child ever taught how to actually speak English?" },
      { id: "why-does-my-child-think-so-much-before-speaking", text: "Why does my child think so much before speaking?" },
      { id: "is-fear-of-making-mistakes-holding-my-child-back", text: "Is fear of making mistakes holding my child back?" },
      { id: "why-is-regular-speaking-practice-missing", text: "Why is regular speaking practice missing?" },
      { id: "does-the-environment-really-make-a-difference", text: "Does the environment really make a difference?" },
      { id: "so-what-actually-helps-a-child-start-speaking", text: "So what actually helps a child start speaking?" },
      { id: "so-what-do-we-conclude", text: "So what do we conclude?" },
    ],
    related: ["english", "speaking"],
  },
];

export function getPost(key: BlogKey): BlogPost {
  const post = blogPosts.find((p) => p.key === key);
  if (!post) throw new Error(`Unknown blog post: ${key}`);
  return post;
}

export const blogsMeta = {
  title: "Blogs for Parents | Brain Yoga Classes",
  description:
    "Discover practical tips, parenting insights and expert guidance on child development, learning techniques, education and building strong foundations for lifelong success.",
} as const;

/** Page metadata for one article: the design's title, the live description, the live URL. */
export function articleMetadata(key: BlogKey) {
  const p = getPost(key);
  return pageMetadata({ title: p.title, description: p.excerpt, path: `/${p.slug}`, type: "article" });
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const;

/** "2026-11-04" → "4 Nov 2026". Done by hand so server and browser always agree (no time zones). */
export function formatPostDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}
