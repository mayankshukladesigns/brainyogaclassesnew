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
