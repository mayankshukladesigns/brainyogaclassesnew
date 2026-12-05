import { z } from "zod";

// No JIT: zod otherwise probes `new Function("")` on first parse, which the CSP
// (no 'unsafe-eval') blocks and reports as a violation. Validation is the same.
z.config({ jitless: true });

/*
 * Form rules shared by the browser and the server (SECURITY-PROMPT §3.4).
 * The browser uses them for friendly field messages; /api/enquiry re-checks
 * every request with `enquirySchema` and never trusts the client.
 * Field names follow CLAUDE-CODE-PROMPT §8 and the live site's forms.
 */

/** Reject markup and control characters in every string. */
const SAFE_TEXT = /^[^<>\p{Cc}]*$/u;
const NAME = /^[\p{L}\p{M} .'-]+$/u;
/** School, class/grade and "other" source: letters, digits and basic punctuation only. */
const FREE_TEXT = /^[\p{L}\p{M}\p{N} .,'’()&/#:+-]*$/u;

/** "+91 98184-23645", "098184 23645" → "9818423645" (or the input, if it can't be read). */
export function normaliseMobile(raw: string): string {
  const digits = raw.replace(/[\s-]/g, "");
  return digits.replace(/^(\+91|91(?=\d{10}$)|0(?=\d{10}$))/, "");
}

export const messages = {
  name: "Enter your name.",
  mobile: "Enter a 10-digit mobile number, like 98184 23645.",
  childAge: "Enter your child’s age, between 2 and 18.",
  email: "Enter an email like name@example.com.",
  consent: "Tick the box so we can contact you about this request.",
  studentName: "Enter your child’s full name.",
  studentAge: "Enter an age between 4 and 18.",
  under4: "Our classes are for children aged 4 and up. For younger children, ask us about daycare.",
  grade: "Enter your child’s class or grade.",
  school: "Enter the school’s name.",
  freeText: "Use letters, numbers and simple punctuation only.",
} as const;

const personName = (message: string = messages.name) =>
  z.string().trim().min(2, message).max(60, message).regex(NAME, message);

const mobile = z
  .string()
  .regex(SAFE_TEXT, messages.mobile)
  .transform(normaliseMobile)
  .pipe(z.string().regex(/^[6-9]\d{9}$/, messages.mobile));

const childAge = z.coerce
  .number({ error: messages.childAge })
  .int(messages.childAge)
  .min(2, messages.childAge)
  .max(18, messages.childAge);

const emailCheck = z.email();
const isEmail = (v: string) => v.length <= 254 && emailCheck.safeParse(v).success;

/** A required email address. */
const email = z.string().trim().refine(isEmail, messages.email);
/** An optional email address: empty, or a valid one. */
const optionalEmail = z
  .string()
  .trim()
  .refine((v) => v === "" || isEmail(v), messages.email);

/** Required free text (school, class/grade): 1–80 characters, no markup. */
const freeText = (message: string) =>
  z.string().trim().min(1, message).max(80, messages.freeText).regex(FREE_TEXT, messages.freeText);

/** Hidden fields every form sends: the honeypot and when the form was first shown. */
const antiBot = {
  website: z.string().max(200).regex(SAFE_TEXT),
  startedAt: z.number().int().nonnegative(),
};

const consent = z.literal(true, { error: messages.consent });

export const preferredTimes = ["Any time", "Morning", "Afternoon", "Evening", "Weekend"] as const;

/*
 * Contact page "Interested in" choices: [value sent, label shown]. Values are
 * the live form's; the first is the default and never blocks a parent.
 */
export const contactPrograms = [
  ["Not sure yet", "Not sure yet – help me choose"],
  ["Abacus", "Abacus"],
  ["Vedic Maths", "Vedic Maths"],
  ["Hindi", "Hindi"],
  ["Handwriting Improvement", "Handwriting Improvement"],
  ["Public Speaking", "Public Speaking"],
  ["Tuition (Class I–X)", "Tuition (Class I–X)"],
  ["Spoken English", "Spoken English"],
  ["Art & Craft", "Art & Craft"],
  ["Personality Development", "Personality Development"],
  ["Calligraphy", "Calligraphy"],
  ["Daycare", "Daycare"],
] as const;
const contactProgramValues = contactPrograms.map(([v]) => v) as [string, ...string[]];

/**
 * Demo request: the homepage "Book a free demo class" form (name, number, age)
 * and the Contact page / Admissions "Just book a free demo" forms, which may add
 * the optional preferred time, program and email.
 */
export const demoSchema = z
  .object({
    form: z.literal("demo"),
    Parent_Name: personName(),
    WhatsApp_Number: mobile,
    Child_Age: childAge,
    Preferred_Time: z.enum(preferredTimes).optional(),
    Program: z.enum(contactProgramValues).optional(),
    email: optionalEmail.optional(),
    consent,
    ...antiBot,
  })
  .strict();

export type DemoInput = z.input<typeof demoSchema>;
export type DemoFieldName = "Parent_Name" | "WhatsApp_Number" | "Child_Age" | "consent";

/*
 * Class-page and Daycare demo request ("Book a free Abacus demo", "Book a visit
 * to our daycare"). The program is fixed by the page and sent as a hidden field;
 * the server checks it against this list and checks the age against that
 * program's range (the ranges drawn on each page's form), so a request can't
 * claim a program or age the page doesn't offer.
 */
export const programAgeRanges = {
  abacus: [4, 10],
  vedic: [12, 60],
  hindi: [5, 80],
  handwriting: [5, 18],
  speaking: [6, 18],
  tuition: [5, 16],
  english: [6, 18],
  art: [5, 18],
  personality: [6, 18],
  calligraphy: [7, 18],
  daycare: [2, 14],
} as const satisfies Record<string, readonly [number, number]>;

export type ProgramKey = keyof typeof programAgeRanges;
const programKeys = Object.keys(programAgeRanges) as [ProgramKey, ...ProgramKey[]];

export const programKey = z.enum(programKeys);

export function ageMessage(min: number, max: number): string {
  return `Enter an age between ${min} and ${max}.`;
}

/**
 * The schema for one program's form. Built per program (rather than one schema
 * with a cross-field check) so an out-of-range age is reported together with
 * any other field errors.
 */
export function classDemoSchemaFor(program: ProgramKey) {
  const [min, max] = programAgeRanges[program];
  const age = ageMessage(min, max);
  return z
    .object({
      form: z.literal("class-demo"),
      Program: z.literal(program),
      Parent_Name: personName(),
      WhatsApp_Number: mobile,
      Child_Age: z.coerce.number({ error: age }).int(age).min(min, age).max(max, age),
      Preferred_Time: z.enum(preferredTimes),
      consent,
      ...antiBot,
    })
    .strict();
}

export type ClassDemoInput = z.input<ReturnType<typeof classDemoSchemaFor>>;

/*
 * Admission application (/admissions, four steps). Choices are [value, label]:
 * the values are the live form's, so the emails read the same as before.
 */
export const improvementAreas = [
  ["Maths Skills", "Improve Maths Skills"],
  ["Concentration", "Increase Concentration"],
  ["Confidence", "Build Confidence"],
  ["Handwriting", "Handwriting Improvement"],
  ["Language", "Language"],
  ["Brain Development", "Overall Brain Development"],
] as const;

export const admissionPrograms = [
  ["Abacus", "Abacus"],
  ["Vedic Maths", "Vedic Maths"],
  ["Hindi Classes", "Hindi Classes"],
  ["Handwriting", "Handwriting Improvement"],
  ["Tuition Classes", "Tuition Classes"],
  ["Public Speaking", "Public Speaking"],
  ["Personality Development", "Personality Development"],
  ["Calligraphy", "Calligraphy"],
  ["Art & Craft", "Painting/Art & Craft"],
  ["Spoken English", "Spoken English/Phonics"],
  ["Not Sure", "Not Sure"],
] as const;

export const hearOptions = ["Social Media", "Google", "Referral", "Nearby / Local Area", "Other"] as const;

const valuesOf = <T extends readonly (readonly [string, string])[]>(list: T) =>
  list.map(([v]) => v) as [T[number][0], ...T[number][0][]];

const ADMISSION_MIN_AGE = 4;

export const admissionSchema = z
  .object({
    form: z.literal("admission"),
    Student_Name: personName(messages.studentName),
    // An empty box would coerce to 0 and read as "under 4", so it is treated as missing.
    Student_Age: z.preprocess(
      (v) => (typeof v === "string" && v.trim() === "" ? undefined : v),
      z.coerce
        .number({ error: messages.studentAge })
        .int(messages.studentAge)
        .min(ADMISSION_MIN_AGE, messages.under4)
        .max(18, messages.studentAge),
    ),
    Class_or_Grade: freeText(messages.grade),
    School_Name: freeText(messages.school),
    Improvement_Areas: z.array(z.enum(valuesOf(improvementAreas))).max(improvementAreas.length),
    Interested_Programs: z.array(z.enum(valuesOf(admissionPrograms))).max(admissionPrograms.length),
    Parent_Name: personName(),
    Contact_Number: mobile,
    Email_ID: email,
    Book_Free_Demo: z.enum(["Yes", "No"]),
    How_Hear_About_Us: z.enum(["", ...hearOptions]),
    Other_Hear_About_Source: z.string().trim().max(80, messages.freeText).regex(FREE_TEXT, messages.freeText),
    consent,
    ...antiBot,
  })
  .strict();

export type AdmissionInput = z.input<typeof admissionSchema>;

/** The workshops shown as "coming soon" on /workshops (live workshops.html). */
export const workshopNames = [
  "Abacus Speed-Math Champion",
  "Speak Up! Public Speaking Camp",
  "Calligraphy & Creative Lettering",
] as const;

/** Workshops "Notify me" sign-up, with the workshops picked by "Remind me about this one". */
export const workshopSchema = z
  .object({
    form: z.literal("workshop-notify"),
    Email_Subscription: email,
    Workshops: z.array(z.enum(workshopNames)).max(workshopNames.length),
    consent,
    ...antiBot,
  })
  .strict();

/** Everything /api/enquiry accepts: one strict schema per form, chosen by `form` (and `Program`). */
export const enquirySchema = z.discriminatedUnion("form", [
  demoSchema,
  z.discriminatedUnion(
    "Program",
    programKeys.map(classDemoSchemaFor) as [
      ReturnType<typeof classDemoSchemaFor>,
      ...ReturnType<typeof classDemoSchemaFor>[],
    ],
  ),
  admissionSchema,
  workshopSchema,
]);

export type Enquiry = z.output<typeof enquirySchema>;
