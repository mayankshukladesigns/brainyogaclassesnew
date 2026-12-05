"use client";

import { GhostButton } from "@/components/ui/GhostButton";
import { site } from "@/content/site";
import { demoSchema, type DemoFieldName } from "@/lib/enquiry-schema";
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
 * Homepage "Book a free demo class" form (Main.dc.html "START"), on the plum panel.
 * Behaviour and states come from form-kit.tsx.
 */
const fieldOrder: readonly DemoFieldName[] = ["Parent_Name", "WhatsApp_Number", "Child_Age", "consent"];
const labels: Record<DemoFieldName, string> = {
  Parent_Name: "Your name",
  WhatsApp_Number: "WhatsApp number",
  Child_Age: "Child’s age",
  consent: "Consent",
};

function read(form: HTMLFormElement, startedAt: number) {
  const data = new FormData(form);
  return {
    form: "demo" as const,
    Parent_Name: String(data.get("Parent_Name") ?? ""),
    WhatsApp_Number: String(data.get("WhatsApp_Number") ?? ""),
    Child_Age: String(data.get("Child_Age") ?? ""),
    consent: data.get("consent") === "on",
    website: String(data.get("website") ?? ""),
    startedAt,
  };
}

const { errId, summaryId } = errorIds("qd");

export function QuickDemoForm() {
  const { status, errors, errorList, formRef, doneRef, onSubmit, revalidate } = useEnquiryForm({
    fieldOrder,
    read,
    schema: demoSchema,
  });
  const described = (k: DemoFieldName) => (errors[k] ? errId(k) : undefined);

  if (status === "sent") {
    return (
      <div role="status">
        <p className="m-0 inline-block rotate-[-3deg] font-hand text-[30px] text-butter">Thank you!</p>
        <h3 ref={doneRef} tabIndex={-1} className="mt-2 text-[30px] leading-[1.15] font-bold tracking-[-0.5px] focus:outline-none">
          Your demo request is in
        </h3>
        <p className="mt-2.5 mb-6 text-[17px] leading-normal text-on-dark">
          We’ll call or WhatsApp you within a day to fix a time that suits your child.
        </p>
        <GhostButton href={site.whatsappHref} light>
          Say hello on WhatsApp
        </GhostButton>
      </div>
    );
  }

  return (
    <>
      <h3 className="text-[30px] leading-[1.15] font-bold tracking-[-0.5px] max-sm:text-[26px]">Book a free demo class</h3>
      <p className="mt-2.5 mb-6 text-[17px] leading-normal text-on-dark">
        Three details and we’ll call you back to fix a time.
      </p>

      <form
        ref={formRef}
        onSubmit={onSubmit}
        noValidate
        className="grid gap-3"
        aria-describedby={errorList.length ? summaryId : undefined}
      >
        <ErrorSummary id={summaryId} list={errorList} errors={errors} labels={labels} />

        <label className="grid gap-1.5 text-[15px] font-semibold">
          Your name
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

        <div className="grid grid-cols-[1.6fr_1fr] gap-3 max-md:grid-cols-1">
          <label className={labelClass}>
            WhatsApp number
            <input
              className={fieldClass}
              name="WhatsApp_Number"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="98765 43210"
              maxLength={16}
              required
              aria-invalid={errors.WhatsApp_Number ? true : undefined}
              aria-describedby={described("WhatsApp_Number")}
              onBlur={revalidate}
            />
            <FieldError id={errId("WhatsApp_Number")} message={errors.WhatsApp_Number} />
          </label>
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
        </div>

        <Honeypot />
        <ConsentField error={errors.consent} errId={errId("consent")} onChange={revalidate} />
        <SendProblem status={status} />
        <SubmitButton status={status} idle="Book my free demo" busy="Booking your demo…" />
      </form>

      <p className="mt-4 mb-0 text-[15px] text-on-dark">
        Prefer to talk?{" "}
        <a href={site.whatsappHref} className="border-b-2 border-coral font-semibold text-white no-underline hover:text-white">
          WhatsApp {site.phoneDisplay}
        </a>
      </p>
    </>
  );
}
