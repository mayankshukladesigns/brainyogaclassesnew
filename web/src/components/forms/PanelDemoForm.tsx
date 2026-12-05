"use client";

import { site } from "@/content/site";
import { contactPrograms, demoSchema, preferredTimes } from "@/lib/enquiry-schema";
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
 * Demo form on the plum panel when no class is fixed (About's "See it for
 * yourself", blocks.py demo_block with program=None): name, WhatsApp number,
 * age, preferred time and "Interested in". Posts as form "demo", like Contact.
 */
type Field = "Parent_Name" | "WhatsApp_Number" | "Child_Age" | "Preferred_Time" | "Program" | "consent";

const fieldOrder: readonly Field[] = ["Parent_Name", "WhatsApp_Number", "Child_Age", "Preferred_Time", "Program", "consent"];
const labels: Record<Field, string> = {
  Parent_Name: "Parent’s name",
  WhatsApp_Number: "WhatsApp number",
  Child_Age: "Child’s age",
  Preferred_Time: "Preferred time",
  Program: "Interested in",
  consent: "Consent",
};

function read(form: HTMLFormElement, startedAt: number) {
  const data = new FormData(form);
  return {
    form: "demo" as const,
    Parent_Name: String(data.get("Parent_Name") ?? ""),
    WhatsApp_Number: String(data.get("WhatsApp_Number") ?? ""),
    Child_Age: String(data.get("Child_Age") ?? ""),
    Preferred_Time: String(data.get("Preferred_Time") ?? ""),
    Program: String(data.get("Program") ?? ""),
    consent: data.get("consent") === "on",
    website: String(data.get("website") ?? ""),
    startedAt,
  };
}

const { errId, summaryId } = errorIds("pd");

export function PanelDemoForm() {
  const { status, errors, errorList, formRef, doneRef, onSubmit, revalidate } = useEnquiryForm({
    fieldOrder,
    read,
    schema: demoSchema,
  });
  const described = (k: Field) => (errors[k] ? errId(k) : undefined);

  if (status === "sent") {
    return (
      <div role="status" className="px-1 py-3">
        <p className="m-0 inline-block rotate-[-3deg] font-hand text-[30px] text-butter">Thank you!</p>
        <h3
          ref={doneRef}
          tabIndex={-1}
          className="mt-2 text-[32px] leading-[1.1] font-extrabold tracking-[-0.8px] focus:outline-none max-sm:text-[28px]"
        >
          Demo request received!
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
            aria-describedby={described("Child_Age")}
            onBlur={revalidate}
          />
          <FieldError id={errId("Child_Age")} message={errors.Child_Age} />
        </label>
        <label className={labelClass}>
          Preferred time
          <select className={`${fieldClass} cursor-pointer`} name="Preferred_Time" defaultValue={preferredTimes[0]}>
            {preferredTimes.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
      </div>

      <label className={labelClass}>
        Interested in
        <select className={`${fieldClass} cursor-pointer`} name="Program" defaultValue={contactPrograms[0][0]}>
          {contactPrograms.map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>

      <Honeypot />
      <ConsentField error={errors.consent} errId={errId("consent")} onChange={revalidate} />
      <SendProblem status={status} />
      <SubmitButton status={status} idle="Book my free demo" busy="Booking your demo…" />

      <p className="m-0 text-[14.5px] text-on-dark">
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
