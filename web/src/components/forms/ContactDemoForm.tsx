"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { contactPrograms, demoSchema, messages, preferredTimes } from "@/lib/enquiry-schema";
import {
  ConsentField,
  ErrorSummary,
  FieldError,
  Honeypot,
  SendProblem,
  SubmitButton,
  errorIds,
  fieldClassLight,
  labelClassLight,
  useEnquiryForm,
} from "./form-kit";

/*
 * Contact page "Book a free demo class" (Contact.dc.html, ContactStates.dc.html),
 * on a white panel. Same fields as the live form: name, WhatsApp number and age
 * are required; preferred time, program and email are optional. Posts as
 * form "demo". Behaviour and states come from form-kit.tsx.
 */
type Field = "Parent_Name" | "WhatsApp_Number" | "Child_Age" | "Preferred_Time" | "Program" | "email" | "consent";

const fieldOrder: readonly Field[] = [
  "Parent_Name",
  "WhatsApp_Number",
  "Child_Age",
  "Preferred_Time",
  "Program",
  "email",
  "consent",
];
const labels: Record<Field, string> = {
  Parent_Name: "Parent’s name",
  WhatsApp_Number: "WhatsApp number",
  Child_Age: "Child’s age",
  Preferred_Time: "Preferred time",
  Program: "Interested in",
  email: "Email",
  consent: "Consent",
};

/** The states board adds a hint for adults who want Hindi classes. */
const AGE_HINT = "Enter your child’s age, between 2 and 18. For adult Hindi classes, choose “Hindi” and tell us on the call.";

function read(form: HTMLFormElement, startedAt: number) {
  const data = new FormData(form);
  return {
    form: "demo" as const,
    Parent_Name: String(data.get("Parent_Name") ?? ""),
    WhatsApp_Number: String(data.get("WhatsApp_Number") ?? ""),
    Child_Age: String(data.get("Child_Age") ?? ""),
    Preferred_Time: String(data.get("Preferred_Time") ?? ""),
    Program: String(data.get("Program") ?? ""),
    email: String(data.get("email") ?? ""),
    consent: data.get("consent") === "on",
    website: String(data.get("website") ?? ""),
    startedAt,
  };
}

const { errId, summaryId } = errorIds("cf");

function Optional({ children }: { children: string }) {
  return <span className="-mt-1 text-sm font-medium text-muted">{children}</span>;
}

export function ContactDemoForm() {
  const { status, errors, errorList, formRef, doneRef, onSubmit, revalidate } = useEnquiryForm({
    fieldOrder,
    read,
    schema: demoSchema,
  });
  const [program, setProgram] = useState<string>(contactPrograms[0][0]);
  const shown = { ...errors, Child_Age: errors.Child_Age === messages.childAge ? AGE_HINT : errors.Child_Age };
  const described = (k: Field) => (shown[k] ? errId(k) : undefined);

  if (status === "sent") {
    return (
      <div role="status" className="py-2">
        <p className="m-0 inline-block rotate-[-3deg] font-hand text-[30px] text-red-ink">Thank you!</p>
        <h3
          ref={doneRef}
          tabIndex={-1}
          className="mt-2 mb-2.5 text-[38px] leading-[1.1] font-extrabold tracking-[-1px] focus:outline-none max-sm:text-[30px]"
        >
          Demo request received!
        </h3>
        <p className="mt-0 mb-6 text-lg leading-[1.55] text-text">
          Thank you. We’ll call or WhatsApp you within 24 hours to confirm a time.
        </p>
        <a
          href={site.whatsappHref}
          className="inline-flex min-h-(--tap) items-center gap-2.5 rounded-pill bg-whatsapp px-[22px] py-3.5 text-[17px] font-semibold text-white no-underline transition-transform duration-200 ease-soft hover:-translate-y-0.5 hover:text-white motion-reduce:hover:translate-y-0"
        >
          Confirm faster on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      className="grid gap-4"
      aria-describedby={errorList.length ? summaryId : undefined}
    >
      <ErrorSummary id={summaryId} list={errorList} errors={shown} labels={labels} tone="light" />

      <div className="grid grid-cols-2 gap-3.5 max-sm:grid-cols-1">
        <label className={labelClassLight}>
          Parent’s name <Optional>Required</Optional>
          <input
            className={fieldClassLight}
            name="Parent_Name"
            type="text"
            autoComplete="name"
            maxLength={60}
            required
            aria-invalid={shown.Parent_Name ? true : undefined}
            aria-describedby={described("Parent_Name")}
            onBlur={revalidate}
          />
          <FieldError id={errId("Parent_Name")} message={shown.Parent_Name} tone="light" />
        </label>
        <label className={labelClassLight}>
          WhatsApp number <Optional>Required</Optional>
          <input
            className={fieldClassLight}
            name="WhatsApp_Number"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="10-digit mobile number"
            maxLength={16}
            required
            aria-invalid={shown.WhatsApp_Number ? true : undefined}
            aria-describedby={described("WhatsApp_Number")}
            onBlur={revalidate}
          />
          <FieldError id={errId("WhatsApp_Number")} message={shown.WhatsApp_Number} tone="light" />
        </label>
      </div>

      <div className="grid grid-cols-2 gap-3.5 max-sm:grid-cols-1">
        <label className={labelClassLight}>
          Child’s age <Optional>Required</Optional>
          <input
            className={fieldClassLight}
            name="Child_Age"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            maxLength={2}
            required
            aria-invalid={shown.Child_Age ? true : undefined}
            aria-describedby={shown.Child_Age ? errId("Child_Age") : "cf-age-hint"}
            onBlur={revalidate}
          />
          <span id="cf-age-hint" className="sr-only">
            Ages 2 to 18
          </span>
          <FieldError id={errId("Child_Age")} message={shown.Child_Age} tone="light" />
        </label>
        <label className={labelClassLight}>
          Preferred time <Optional>Optional</Optional>
          <select
            className={`${fieldClassLight} cursor-pointer`}
            name="Preferred_Time"
            defaultValue={preferredTimes[0]}
            onChange={revalidate}
          >
            {preferredTimes.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
      </div>

      <label className={labelClassLight}>
        Interested in
        <select
          className={`${fieldClassLight} cursor-pointer`}
          name="Program"
          value={program}
          aria-describedby={program === contactPrograms[0][0] ? "cf-program-hint" : undefined}
          onChange={(e) => {
            setProgram(e.target.value);
            revalidate();
          }}
        >
          {contactPrograms.map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        {program === contactPrograms[0][0] && (
          <span id="cf-program-hint" className="text-[14.5px] font-normal text-text">
            We’ll suggest a class based on your child’s age and what you’d like to improve.
          </span>
        )}
      </label>

      <label className={labelClassLight}>
        Email <Optional>Optional, for confirmation</Optional>
        <input
          className={fieldClassLight}
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
          aria-invalid={shown.email ? true : undefined}
          aria-describedby={described("email")}
          onBlur={revalidate}
        />
        <FieldError id={errId("email")} message={shown.email} tone="light" />
      </label>

      <Honeypot />
      <ConsentField error={shown.consent} errId={errId("consent")} onChange={revalidate} tone="light" />
      <SendProblem status={status} tone="light" />
      <SubmitButton status={status} idle="Book my free demo" busy="Booking your demo…" />

      <p className="m-0 text-[15px] text-text">
        Prefer to talk?{" "}
        <a href={site.whatsappHref} className="font-semibold">
          WhatsApp us
        </a>{" "}
        or call{" "}
        <a href={site.phoneHref} className="font-semibold whitespace-nowrap">
          {site.phoneDisplay}
        </a>
        .
      </p>
    </form>
  );
}
