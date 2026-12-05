import { z } from "zod";

/*
 * Form rules shared by the browser and the server (SECURITY-PROMPT §3.4).
 * The browser uses them for friendly field messages; /api/enquiry (Phase 5)
 * re-checks every request with the same schema and never trusts the client.
 * Field names follow CLAUDE-CODE-PROMPT §8.
 */

/** Reject markup and control characters in every string. */
const SAFE_TEXT = /^[^<>\p{Cc}]*$/u;
const NAME = /^[\p{L}\p{M} .'-]+$/u;

/** "+91 98184-23645", "098184 23645" → "9818423645" (or the input, if it can't be read). */
export function normaliseMobile(raw: string): string {
  const digits = raw.replace(/[\s-]/g, "");
  return digits.replace(/^(\+91|91(?=\d{10}$)|0(?=\d{10}$))/, "");
}

export const messages = {
  name: "Enter your name.",
  mobile: "Enter a 10-digit mobile number, like 98184 23645.",
  childAge: "Enter your child’s age, between 2 and 18.",
  consent: "Tick the box so we can contact you about this request.",
} as const;

const personName = z
  .string()
  .trim()
  .min(2, messages.name)
  .max(60, messages.name)
  .regex(NAME, messages.name);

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

/** Hidden fields every form sends: the honeypot and when the form was first shown. */
const antiBot = {
  website: z.string().max(200),
  startedAt: z.number().int().nonnegative(),
};

/**
 * Demo request (homepage "Book a free demo class" and, in Phase 5, the Contact
 * page form, which adds Preferred_Time, Program and email from src/content).
 */
export const demoSchema = z
  .object({
    form: z.literal("demo"),
    Parent_Name: personName,
    WhatsApp_Number: mobile,
    Child_Age: childAge,
    consent: z.literal(true, { error: messages.consent }),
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

export const preferredTimes = ["Any time", "Morning", "Afternoon", "Evening", "Weekend"] as const;

export const programKey = z.enum(programKeys);

export function ageMessage(min: number, max: number): string {
  return `Enter an age between ${min} and ${max}.`;
}

/**
 * The schema for one program's form. Built per program (rather than one schema
 * with a cross-field check) so an out-of-range age is reported together with
 * any other field errors. The server reads `Program` with `programKey` first,
 * then parses the whole body with this.
 */
export function classDemoSchemaFor(program: ProgramKey) {
  const [min, max] = programAgeRanges[program];
  const age = ageMessage(min, max);
  return z
    .object({
      form: z.literal("class-demo"),
      Program: z.literal(program),
      Parent_Name: personName,
      WhatsApp_Number: mobile,
      Child_Age: z.coerce.number({ error: age }).int(age).min(min, age).max(max, age),
      Preferred_Time: z.enum(preferredTimes),
      consent: z.literal(true, { error: messages.consent }),
      ...antiBot,
    })
    .strict();
}

export type ClassDemoInput = z.input<ReturnType<typeof classDemoSchemaFor>>;
