"use client";

import { useMemo } from "react";
import { beadBg, type BeadColour } from "@/content/classes";
import { site } from "@/content/site";
import { classDemoSchemaFor, preferredTimes, programAgeRanges, type ProgramKey } from "@/lib/enquiry-schema";
import {
  ConsentField,
  ErrorSummary,
  FieldError,
  Honeypot,
  SendProblem,
  SubmitButton,
  errorIds,
  fieldClass,
  labelClass,
  useEnquiryForm,
} from "./form-kit";

/*
 * Free-demo form on each class page and the visit form on Daycare
 * (generators/blocks.py demo_block). The program is fixed by the page: shown
 * as a chip and sent as a hidden field. Behaviour and states: form-kit.tsx.
 */
type Field = "Parent_Name" | "WhatsApp_Number" | "Child_Age" | "Preferred_Time" | "consent";

const fieldOrder: readonly Field[] = ["Parent_Name", "WhatsApp_Number", "Child_Age", "Preferred_Time", "consent"];
const labels: Record<Field, string> = {
  Parent_Name: "Parent’s name",
  WhatsApp_Number: "WhatsApp number",
  Child_Age: "Child’s age",
  Preferred_Time: "Preferred time",
  consent: "Consent",
};

type ClassDemoFormProps = {
  program: ProgramKey;
  /** Shown on the chip: "Program: Abacus". */
  programName: string;
  colour: BeadColour;
  /** "Book my free demo" / "Book my visit". */
  submitLabel: string;
  /** Sent state heading: "Demo request received!" / "Visit request received!". */
  sentHeading: string;
};

const { errId, summaryId } = errorIds("cd");

export function ClassDemoForm({ program, programName, colour, submitLabel, sentHeading }: ClassDemoFormProps) {
  const schema = useMemo(() => classDemoSchemaFor(program), [program]);
  const read = useMemo(
    () => (form: HTMLFormElement, startedAt: number) => {
      const data = new FormData(form);
      return {
        form: "class-demo" as const,
        Program: program,
        Parent_Name: String(data.get("Parent_Name") ?? ""),
        WhatsApp_Number: String(data.get("WhatsApp_Number") ?? ""),
        Child_Age: String(data.get("Child_Age") ?? ""),
        Preferred_Time: String(data.get("Preferred_Time") ?? ""),
        consent: data.get("consent") === "on",
        website: String(data.get("website") ?? ""),
        startedAt,
      };
    },
    [program],
  );
  const { status, errors, errorList, formRef, doneRef, onSubmit, revalidate } = useEnquiryForm({
    fieldOrder,
    read,
    schema,
  });
  const described = (k: Field) => (errors[k] ? errId(k) : undefined);
  const [minAge, maxAge] = programAgeRanges[program];

  if (status === "sent") {
    return (
      <div role="status" className="px-1 py-3">
        <p className="m-0 inline-block rotate-[-3deg] font-hand text-[30px] text-butter">Thank you!</p>
        <h3
          ref={doneRef}
          tabIndex={-1}
          className="mt-2 text-[32px] leading-[1.1] font-extrabold tracking-[-0.8px] focus:outline-none max-sm:text-[28px]"
        >
          {sentHeading}
        </h3>
        <p className="mt-2.5 mb-6 text-[17px] leading-normal text-on-dark">
          We’ll call or WhatsApp you within 24 hours to confirm a time.
        </p>
        <a
          href={site.whatsappHref}
          className="inline-flex min-h-(--tap) items-center gap-2 rounded-pill bg-whatsapp px-[22px] py-3.5 text-[17px] font-semibold text-white no-underline transition-transform duration-200 ease-soft hover:-translate-y-0.5 hover:text-white motion-reduce:hover:translate-y-0"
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
      className="grid gap-3.5"
      aria-describedby={errorList.length ? summaryId : undefined}
    >
      <ErrorSummary id={summaryId} list={errorList} errors={errors} labels={labels} />

      <label className={labelClass}>
        Parent’s name
        <input
          className={fieldClass}
          name="Parent_Name"
          type="text"
          autoComplete="name"
          maxLength={60}
          required
          aria-invalid={errors.Parent_Name ? true : undefined}
          aria-describedby={described("Parent_Name")}
          onBlur={revalidate}
        />
        <FieldError id={errId("Parent_Name")} message={errors.Parent_Name} />
      </label>

      <label className={labelClass}>
        WhatsApp number
        <input
          className={fieldClass}
          name="WhatsApp_Number"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="10-digit mobile number"
          maxLength={16}
          required
          aria-invalid={errors.WhatsApp_Number ? true : undefined}
          aria-describedby={described("WhatsApp_Number")}
          onBlur={revalidate}
        />
        <FieldError id={errId("WhatsApp_Number")} message={errors.WhatsApp_Number} />
      </label>

      <div className="grid grid-cols-2 gap-3 max-sm:grid-cols-1">
        <label className={labelClass}>
          Child’s age
          <input
            className={fieldClass}
            name="Child_Age"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            maxLength={2}
            required
            aria-invalid={errors.Child_Age ? true : undefined}
            aria-describedby={errors.Child_Age ? errId("Child_Age") : "cd-age-hint"}
            onBlur={revalidate}
          />
          <span id="cd-age-hint" className="sr-only">
            Ages {minAge} to {maxAge}
          </span>
          <FieldError id={errId("Child_Age")} message={errors.Child_Age} />
        </label>
        <label className={labelClass}>
          Preferred time
          <select
            className={`${fieldClass} cursor-pointer`}
            name="Preferred_Time"
            defaultValue={preferredTimes[0]}
            aria-invalid={errors.Preferred_Time ? true : undefined}
            aria-describedby={described("Preferred_Time")}
            onChange={revalidate}
          >
            {preferredTimes.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          <FieldError id={errId("Preferred_Time")} message={errors.Preferred_Time} />
        </label>
      </div>

      <div className="flex items-center gap-2.5 rounded-[14px] bg-white/8 px-3.5 py-3 text-base">
        <span aria-hidden="true" className={`size-3.5 flex-none rounded-pill ${beadBg[colour]}`} />
        Program: <strong>{programName}</strong>
      </div>

      <Honeypot />
      <ConsentField error={errors.consent} errId={errId("consent")} onChange={revalidate} />
      <SendProblem status={status} />
      <SubmitButton status={status} idle={submitLabel} busy="Sending your request…" />

      <p className="m-0 mt-0.5 text-[14.5px] text-on-dark">
        Prefer to talk?{" "}
        <a href={site.whatsappHref} className="font-semibold text-white hover:text-white">
          WhatsApp us
        </a>{" "}
        or call{" "}
        <a href={site.phoneHref} className="font-semibold whitespace-nowrap text-white hover:text-white">
          {site.phoneDisplay}
        </a>
        .
      </p>
    </form>
  );
}
