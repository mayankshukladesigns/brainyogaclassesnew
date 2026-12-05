import "server-only";
import { classes } from "@/content/classes";
import type { Enquiry, ProgramKey } from "@/lib/enquiry-schema";

/*
 * Builds the FormSubmit payload on the server (SECURITY-PROMPT §3.6).
 *
 * - `_subject` comes from a fixed map; only the class name is added, and only
 *   from the allow-listed program keys.
 * - `_replyto` is set only from an email address that passed validation.
 * - User input never reaches `_next`, `_cc`, `_webhook`, `_autoresponse` or
 *   `_subject`, and the anti-bot fields are never forwarded.
 */

const programNames: Record<ProgramKey, string> = {
  ...(Object.fromEntries(classes.map((c) => [c.key, c.name])) as Record<Exclude<ProgramKey, "daycare">, string>),
  daycare: "Daycare visit",
};

const subjects = {
  demo: "New demo request",
  "class-demo": "New demo request",
  admission: "New admission application",
  "workshop-notify": "New workshop subscriber",
} as const satisfies Record<Enquiry["form"], string>;

const fixed = { _template: "table", _captcha: "false" } as const;

export function buildMail(data: Enquiry): Record<string, string> {
  switch (data.form) {
    case "demo":
      return {
        ...fixed,
        _subject: subjects.demo,
        ...(data.email ? { _replyto: data.email } : {}),
        Parent_Name: data.Parent_Name,
        WhatsApp_Number: data.WhatsApp_Number,
        Child_Age: String(data.Child_Age),
        ...(data.Preferred_Time ? { Preferred_Time: data.Preferred_Time } : {}),
        ...(data.Program ? { Program: data.Program } : {}),
        ...(data.email ? { email: data.email } : {}),
        Consent: "Yes, parent or guardian",
      };
    case "class-demo":
      return {
        ...fixed,
        _subject: `${subjects["class-demo"]}: ${programNames[data.Program]}`,
        Program: programNames[data.Program],
        Parent_Name: data.Parent_Name,
        WhatsApp_Number: data.WhatsApp_Number,
        Child_Age: String(data.Child_Age),
        Preferred_Time: data.Preferred_Time,
        Consent: "Yes, parent or guardian",
      };
    case "admission":
      return {
        ...fixed,
        _subject: subjects.admission,
        _replyto: data.Email_ID,
        Student_Name: data.Student_Name,
        Student_Age: String(data.Student_Age),
        Class_or_Grade: data.Class_or_Grade,
        School_Name: data.School_Name,
        Improvement_Areas: data.Improvement_Areas.join(", ") || "None picked",
        Interested_Programs: data.Interested_Programs.join(", ") || "None picked",
        Parent_Name: data.Parent_Name,
        Contact_Number: data.Contact_Number,
        Email_ID: data.Email_ID,
        Book_Free_Demo: data.Book_Free_Demo,
        How_Hear_About_Us: data.How_Hear_About_Us || "Not given",
        ...(data.How_Hear_About_Us === "Other" && data.Other_Hear_About_Source
          ? { Other_Hear_About_Source: data.Other_Hear_About_Source }
          : {}),
        Consent: "Yes, parent or guardian",
      };
    case "workshop-notify":
      return {
        ...fixed,
        _subject: subjects["workshop-notify"],
        _replyto: data.Email_Subscription,
        Email_Subscription: data.Email_Subscription,
        Workshops: data.Workshops.join(", ") || "Any",
        Consent: "Yes",
      };
  }
}
