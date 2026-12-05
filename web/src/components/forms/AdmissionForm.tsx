"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowUpRight } from "@/components/icons";
import { site } from "@/content/site";
import {
  admissionPrograms,
  admissionSchema,
  demoSchema,
  hearOptions,
  improvementAreas,
  messages,
} from "@/lib/enquiry-schema";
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
  type Status,
} from "./form-kit";

/*
 * /admissions #apply (Admissions.dc.html, AdmissionsStates.dc.html).
 *
 * Two modes behind a segmented switch: the 4-step application (form
 * "admission") and "Just book a free demo" (form "demo"). Each step's
 * Continue checks only that step; the first wrong field gets focus. Steps
 * slide in from the side they come from; finished steps get a tick. All four
 * steps stay in the form (only the current one shows), so nothing typed is
 * lost going back and forth, or when sending fails.
 */
export function AdmissionForm() {
  const [mode, setMode] = useState<"apply" | "demo">("apply");
  const seg = (on: boolean) =>
    `min-h-(--tap) cursor-pointer rounded-pill border-0 px-5 py-3 text-base font-semibold transition-colors duration-200 ${
      on ? "bg-ink text-white" : "bg-transparent text-text hover:text-ink"
    }`;

  return (
    <div className="rounded-lg border-3 border-ink bg-white px-9 py-8 max-md:px-6 max-sm:rounded-md max-sm:px-4 max-sm:py-6">
      <div
        role="group"
        aria-label="Choose what you want to do"
        className="mb-7 inline-flex flex-wrap gap-1 rounded-pill bg-lavender-150 p-[5px] max-sm:flex max-sm:rounded-[22px]"
      >
        <button type="button" aria-pressed={mode === "apply"} onClick={() => setMode("apply")} className={seg(mode === "apply")}>
          Apply for admission
        </button>
        <button type="button" aria-pressed={mode === "demo"} onClick={() => setMode("demo")} className={seg(mode === "demo")}>
          Just book a free demo
        </button>
      </div>
      {mode === "apply" ? <ApplyForm /> : <DemoOnlyForm />}
    </div>
  );
}

/* ---------------------------------------------------------------- sent ---- */

function Sent({ title, doneRef }: { title: string; doneRef: React.RefObject<HTMLHeadingElement | null> }) {
  const next = [
    { mark: "✓", text: "Form received", bg: "bg-mint" },
    { mark: "2", text: "We call you back", bg: "bg-lavender" },
    { mark: "3", text: "Free demo class", bg: "bg-butter" },
  ];
  return (
    <div role="status" className="pt-2 pb-1">
      <p className="m-0 inline-block rotate-[-3deg] font-hand text-[32px] text-red-ink">Thank you!</p>
      <h3
        ref={doneRef}
        tabIndex={-1}
        className="mt-2 mb-2.5 text-[38px] leading-[1.1] font-extrabold tracking-[-1px] focus:outline-none max-sm:text-[30px]"
      >
        {title}
      </h3>
      <p className="mt-0 mb-6 max-w-[520px] text-lg leading-[1.55] text-text">
        We’ll call or WhatsApp you within 24 hours to fix a time for your child’s free demo class.
      </p>
      <ol className="m-0 mb-7 grid list-none gap-3 p-0 text-[17px]">
        {next.map((n) => (
          <li key={n.text} className="flex items-center gap-3">
            <span aria-hidden="true" className={`grid size-8 flex-none place-items-center rounded-pill font-extrabold ${n.bg}`}>
              {n.mark}
            </span>
            {n.text}
          </li>
        ))}
      </ol>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <a
          href={site.whatsappHref}
          className="inline-flex min-h-(--tap) items-center rounded-pill bg-whatsapp px-[22px] py-3.5 text-[17px] font-semibold text-white no-underline hover:text-white"
        >
          Say hello on WhatsApp
        </a>
        <Link href="/" className="border-b-2 border-coral pb-0.5 font-semibold no-underline">
          Back to home
        </Link>
      </div>
    </div>
  );
}

/* ---------------------------------------------------- the application ---- */

type Field =
  | "Student_Name"
  | "Student_Age"
  | "Class_or_Grade"
  | "School_Name"
  | "Improvement_Areas"
  | "Interested_Programs"
  | "Parent_Name"
  | "Contact_Number"
  | "Email_ID"
  | "Book_Free_Demo"
  | "How_Hear_About_Us"
  | "Other_Hear_About_Source"
  | "consent";

const steps: readonly { label: string; fields: readonly Field[] }[] = [
  { label: "Your child", fields: ["Student_Name", "Student_Age", "Class_or_Grade", "School_Name"] },
  { label: "Goals", fields: ["Improvement_Areas", "Interested_Programs"] },
  { label: "Your details", fields: ["Parent_Name", "Contact_Number", "Email_ID"] },
  { label: "Demo", fields: ["Book_Free_Demo", "How_Hear_About_Us", "Other_Hear_About_Source", "consent"] },
];
const fieldOrder: readonly Field[] = steps.flatMap((s) => s.fields);

function readApplication(form: HTMLFormElement, startedAt: number) {
  const data = new FormData(form);
  const text = (k: string) => String(data.get(k) ?? "");
  return {
    form: "admission" as const,
    Student_Name: text("Student_Name"),
    Student_Age: text("Student_Age"),
    Class_or_Grade: text("Class_or_Grade"),
    School_Name: text("School_Name"),
    Improvement_Areas: data.getAll("Improvement_Areas").map(String),
    Interested_Programs: data.getAll("Interested_Programs").map(String),
    Parent_Name: text("Parent_Name"),
    Contact_Number: text("Contact_Number"),
    Email_ID: text("Email_ID"),
    Book_Free_Demo: text("Book_Free_Demo"),
    How_Hear_About_Us: text("How_Hear_About_Us"),
    // Only sent with "Other"; otherwise a leftover answer is dropped.
    Other_Hear_About_Source: text("How_Hear_About_Us") === "Other" ? text("Other_Hear_About_Source") : "",
    consent: data.get("consent") === "on",
    website: text("website"),
    startedAt,
  };
}

const { errId } = errorIds("ad");

function Chip({
  name,
  value,
  label,
  checked,
  onToggle,
}: {
  name: string;
  value: string;
  label: string;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <label
      className={`relative inline-flex min-h-(--tap) cursor-pointer items-center gap-2 rounded-pill border-2 px-4 py-2.5 text-base font-semibold transition-colors duration-150 has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus ${
        checked ? "border-ink bg-ink text-white" : "border-field-border bg-white text-ink hover:border-ink"
      }`}
    >
      <input type="checkbox" name={name} value={value} checked={checked} onChange={onToggle} className="sr-only" />
      {checked && <span aria-hidden="true">✓</span>}
      {label}
    </label>
  );
}

function StepField({
  label,
  hint,
  error,
  id,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  id: string;
  children: ReactNode;
}) {
  return (
    <label className={labelClassLight}>
      <span>
        {label}
        {hint && <span className="ml-1.5 font-medium text-muted">{hint}</span>}
      </span>
      {children}
      <FieldError id={id} message={error} tone="light" />
    </label>
  );
}

function ApplyForm() {
  const { status, errors, formRef, doneRef, onSubmit, revalidate, checkFields } = useEnquiryForm({
    fieldOrder,
    read: readApplication,
    schema: admissionSchema,
  });
  const [step, setStep] = useState(1);
  const [dir, setDir] = useState<"next" | "back">("next");
  const [improve, setImprove] = useState<string[]>([]);
  const [programs, setPrograms] = useState<string[]>([]);
  const [demo, setDemo] = useState<"Yes" | "No">("Yes");
  const [hear, setHear] = useState("");
  const stepRefs = useRef<(HTMLFieldSetElement | null)[]>([]);
  const moved = useRef(false);

  // After Continue / Back, put focus on the new step's first field.
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    stepRefs.current[step - 1]?.querySelector<HTMLElement>("input, select, button")?.focus();
  }, [step]);

  if (status === "sent") return <Sent title="Application received" doneRef={doneRef} />;

  const go = (to: number) => {
    setDir(to > step ? "next" : "back");
    moved.current = true;
    setStep(to);
  };
  const next = () => {
    if (checkFields(steps[step - 1].fields)) go(step + 1);
  };
  const submit = (event: FormEvent<HTMLFormElement>) => {
    if (step < 4) {
      // Enter in a field means Continue, not send.
      event.preventDefault();
      next();
      return;
    }
    void onSubmit(event);
  };
  const toggle = (list: string[], set: (v: string[]) => void, v: string) =>
    set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  const described = (k: Field) => (errors[k] ? errId(k) : undefined);
  const invalid = (k: Field) => (errors[k] ? true : undefined);
  const chosen = admissionPrograms.filter(([v]) => programs.includes(v)).map(([, label]) => label);
  const show = (n: number) => (n === step ? `grid min-w-0 gap-4 border-0 p-0 m-0 step-in-${dir}` : "hidden");
  const legend = "mb-1 p-0 text-[30px] leading-[1.1] font-extrabold tracking-[-0.8px] max-sm:text-2xl";

  return (
    <form ref={formRef} onSubmit={submit} noValidate>
      {/* Progress */}
      <div className="relative mb-7">
        <span aria-hidden="true" className="absolute top-[21px] right-[22px] left-[22px] h-[3px] bg-field-border" />
        <span
          aria-hidden="true"
          className="absolute top-[21px] left-[22px] h-[3px] bg-ink transition-[width] duration-300 ease-soft motion-reduce:transition-none"
          style={{ width: `calc((100% - 44px) * ${(step - 1) / 3})` }}
        />
        <ol className="relative m-0 grid list-none grid-cols-4 p-0">
          {steps.map((s, i) => {
            const n = i + 1;
            const done = n < step;
            const current = n === step;
            return (
              <li key={s.label} className="grid justify-items-start gap-2" aria-current={current ? "step" : undefined}>
                <span
                  aria-hidden="true"
                  className={`grid size-11 place-items-center rounded-pill text-lg font-extrabold ${
                    done
                      ? "bg-mint text-ink"
                      : current
                        ? "bg-coral text-ink shadow-[0_0_0_5px_var(--coral-tint)]"
                        : "border-2 border-field-border bg-white text-muted"
                  }`}
                >
                  {done ? "✓" : n}
                </span>
                <span className={`text-[15px] leading-tight max-sm:text-[13px] ${current ? "font-bold text-ink" : "font-medium text-muted"}`}>
                  {s.label}
                  {done && <span className="sr-only"> (done)</span>}
                </span>
              </li>
            );
          })}
        </ol>
      </div>
      <p aria-live="polite" className="mt-0 mb-1.5 text-[15px] text-muted">
        Step {step} of 4
      </p>

      {/* Step 1 */}
      <fieldset ref={(el) => void (stepRefs.current[0] = el)} className={show(1)}>
        <legend className={legend}>About your child</legend>
        <StepField label="Student name" error={errors.Student_Name} id={errId("Student_Name")}>
          <input
            className={fieldClassLight}
            name="Student_Name"
            type="text"
            autoComplete="off"
            maxLength={60}
            placeholder="Enter student’s full name"
            aria-invalid={invalid("Student_Name")}
            aria-describedby={described("Student_Name")}
            onBlur={revalidate}
          />
        </StepField>
        <div className="grid grid-cols-2 gap-3.5 max-sm:grid-cols-1">
          <div className="grid content-start gap-1.5">
            <StepField label="Student age" error={errors.Student_Age} id={errId("Student_Age")}>
              <input
                className={fieldClassLight}
                name="Student_Age"
                type="text"
                inputMode="numeric"
                autoComplete="off"
                maxLength={2}
                placeholder="e.g. 7"
                aria-invalid={invalid("Student_Age")}
                aria-describedby={described("Student_Age")}
                onBlur={revalidate}
              />
            </StepField>
            {errors.Student_Age === messages.under4 && (
              <Link href="/daycare" className="justify-self-start border-b-2 border-coral pb-0.5 font-bold no-underline">
                See daycare
              </Link>
            )}
          </div>
          <StepField label="Class / Grade" error={errors.Class_or_Grade} id={errId("Class_or_Grade")}>
            <input
              className={fieldClassLight}
              name="Class_or_Grade"
              type="text"
              autoComplete="off"
              maxLength={80}
              placeholder="e.g. 2nd Grade"
              aria-invalid={invalid("Class_or_Grade")}
              aria-describedby={described("Class_or_Grade")}
              onBlur={revalidate}
            />
          </StepField>
        </div>
        <StepField label="School name" error={errors.School_Name} id={errId("School_Name")}>
          <input
            className={fieldClassLight}
            name="School_Name"
            type="text"
            autoComplete="off"
            maxLength={80}
            placeholder="Enter school name"
            aria-invalid={invalid("School_Name")}
            aria-describedby={described("School_Name")}
            onBlur={revalidate}
          />
        </StepField>
      </fieldset>

      {/* Step 2 */}
      <fieldset ref={(el) => void (stepRefs.current[1] = el)} className={show(2)}>
        <legend className={legend}>What are you looking to improve in your child?</legend>
        <p className="m-0 -mt-2 font-hand text-xl text-focus">pick as many as you like</p>
        <div className="flex flex-wrap gap-2.5">
          {improvementAreas.map(([value, label]) => (
            <Chip
              key={value}
              name="Improvement_Areas"
              value={value}
              label={label}
              checked={improve.includes(value)}
              onToggle={() => toggle(improve, setImprove, value)}
            />
          ))}
        </div>
        <fieldset className="m-0 mt-3 grid min-w-0 gap-3 border-0 p-0">
          <legend className="mb-3 p-0 text-2xl font-extrabold tracking-[-0.5px] max-sm:text-[21px]">
            Which programs are you interested in?
          </legend>
          <div className="flex flex-wrap gap-2.5">
            {admissionPrograms.map(([value, label]) => (
              <Chip
                key={value}
                name="Interested_Programs"
                value={value}
                label={label}
                checked={programs.includes(value)}
                onToggle={() => toggle(programs, setPrograms, value)}
              />
            ))}
          </div>
        </fieldset>
        {programs.length === 0 && (
          <p className="m-0 rounded-[18px] bg-lavender-50 px-[18px] py-3.5 text-base leading-normal">
            <strong>Not sure? That’s fine.</strong> We’ll help you choose on the call.
          </p>
        )}
      </fieldset>

      {/* Step 3 */}
      <fieldset ref={(el) => void (stepRefs.current[2] = el)} className={show(3)}>
        <legend className={legend}>Your details</legend>
        <StepField label="Parent name" error={errors.Parent_Name} id={errId("Parent_Name")}>
          <input
            className={fieldClassLight}
            name="Parent_Name"
            type="text"
            autoComplete="name"
            maxLength={60}
            placeholder="Enter parent’s full name"
            aria-invalid={invalid("Parent_Name")}
            aria-describedby={described("Parent_Name")}
            onBlur={revalidate}
          />
        </StepField>
        <StepField label="Contact number" hint="WhatsApp preferred" error={errors.Contact_Number} id={errId("Contact_Number")}>
          <input
            className={fieldClassLight}
            name="Contact_Number"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={16}
            placeholder="+91 XXXXX XXXXX"
            aria-invalid={invalid("Contact_Number")}
            aria-describedby={described("Contact_Number")}
            onBlur={revalidate}
          />
        </StepField>
        <StepField label="Email ID" error={errors.Email_ID} id={errId("Email_ID")}>
          <input
            className={fieldClassLight}
            name="Email_ID"
            type="email"
            autoComplete="email"
            maxLength={254}
            placeholder="your@email.com"
            aria-invalid={invalid("Email_ID")}
            aria-describedby={described("Email_ID")}
            onBlur={revalidate}
          />
        </StepField>
      </fieldset>

      {/* Step 4 */}
      <fieldset ref={(el) => void (stepRefs.current[3] = el)} className={show(4)}>
        <legend className={legend}>Would you like to book a FREE demo class?</legend>
        <div className="grid grid-cols-2 gap-3 max-sm:grid-cols-1">
          {(
            [
              ["Yes", "Yes, please", "We’ll call to fix a time"],
              ["No", "No, not now", "Just the admission"],
            ] as const
          ).map(([value, title, note]) => (
            <label
              key={value}
              className={`relative block cursor-pointer rounded-[20px] border-2 px-5 py-[18px] has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus ${
                demo === value ? "border-ink bg-cream-tint" : "border-field-border bg-white hover:border-ink"
              }`}
            >
              <input
                type="radio"
                name="Book_Free_Demo"
                value={value}
                checked={demo === value}
                onChange={() => setDemo(value)}
                className="sr-only"
              />
              <strong className="block text-xl">{title}</strong>
              <span className="text-[15px] text-text">{note}</span>
            </label>
          ))}
        </div>
        <label className={`${labelClassLight} mt-2`}>
          How did you hear about us?
          <select
            className={`${fieldClassLight} cursor-pointer`}
            name="How_Hear_About_Us"
            value={hear}
            onChange={(e) => {
              setHear(e.target.value);
              revalidate();
            }}
          >
            <option value="">Select an option</option>
            {hearOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </label>
        {hear === "Other" && (
          <div className="grid gap-1.5">
            <input
              className={fieldClassLight}
              name="Other_Hear_About_Source"
              type="text"
              maxLength={80}
              aria-label="Where did you hear about us?"
              placeholder="Please specify..."
              aria-invalid={invalid("Other_Hear_About_Source")}
              aria-describedby={described("Other_Hear_About_Source")}
              onBlur={revalidate}
            />
            <FieldError id={errId("Other_Hear_About_Source")} message={errors.Other_Hear_About_Source} tone="light" />
          </div>
        )}
        <p className="m-0 rounded-[18px] bg-lavender-50 px-[18px] py-4 text-base leading-normal">
          <strong>You’re interested in:</strong>{" "}
          {chosen.length ? chosen.join(", ") : "nothing picked yet. That’s fine, we’ll help you choose."}
        </p>
        <Honeypot />
        <ConsentField error={errors.consent} errId={errId("consent")} onChange={revalidate} tone="light" />
        <SendProblem
          status={status}
          tone="light"
          title="Your application didn’t send"
          text="Check your internet connection and try again. Your answers are still here."
          waLabel="Send on WhatsApp"
        />
      </fieldset>

      {/* Navigation */}
      <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-field-border pt-[22px]">
        {step > 1 ? (
          <button
            type="button"
            onClick={() => go(step - 1)}
            className="min-h-(--tap) cursor-pointer rounded-pill border-2 border-ink bg-white px-[22px] py-3 text-base font-semibold text-ink transition-transform duration-200 ease-soft hover:-translate-y-0.5 motion-reduce:hover:translate-y-0"
          >
            Back
          </button>
        ) : (
          <span className="text-[15px] text-muted">All fields in this step are needed</span>
        )}
        {step < 4 ? (
          <button
            type="button"
            onClick={next}
            className="group inline-flex min-h-(--tap) cursor-pointer items-center gap-3 rounded-pill border-0 bg-ink py-2.5 pr-2.5 pl-6 text-[17px] font-semibold text-white transition-transform duration-200 ease-soft hover:-translate-y-0.5 active:scale-[0.98] motion-reduce:hover:translate-y-0"
          >
            Continue
            <span className="grid size-9 place-items-center rounded-pill bg-coral text-ink transition-transform duration-200 ease-soft group-hover:rotate-45">
              <ArrowUpRight size={16} />
            </span>
          </button>
        ) : (
          <SendButton status={status} />
        )}
      </div>
    </form>
  );
}

function SendButton({ status }: { status: Status }) {
  return (
    <span className="grid justify-items-end gap-1.5">
      <SubmitButton status={status} idle="Send application" busy="Sending application…" />
      {status === "sending" && <span className="text-[14.5px] text-muted">This takes a few seconds.</span>}
    </span>
  );
}

/* ---------------------------------------------- just book a free demo ---- */

type DemoField = "Parent_Name" | "WhatsApp_Number" | "Child_Age" | "consent";
const demoOrder: readonly DemoField[] = ["Parent_Name", "WhatsApp_Number", "Child_Age", "consent"];
const demoLabels: Record<DemoField, string> = {
  Parent_Name: "Parent name",
  WhatsApp_Number: "WhatsApp number",
  Child_Age: "Child’s age",
  consent: "Consent",
};
const demoIds = errorIds("adq");

function readDemo(form: HTMLFormElement, startedAt: number) {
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

function DemoOnlyForm() {
  const { status, errors, errorList, formRef, doneRef, onSubmit, revalidate } = useEnquiryForm({
    fieldOrder: demoOrder,
    read: readDemo,
    schema: demoSchema,
  });
  const { errId: eid, summaryId } = demoIds;
  const described = (k: DemoField) => (errors[k] ? eid(k) : undefined);

  if (status === "sent") return <Sent title="Demo request received" doneRef={doneRef} />;

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      className="grid gap-4"
      aria-describedby={errorList.length ? summaryId : undefined}
    >
      <h3 className="m-0 text-[30px] font-extrabold tracking-[-0.8px] max-sm:text-2xl">Book a free demo class</h3>
      <p className="m-0 -mt-1.5 mb-1 text-[17px] text-text">Three details and we’ll call you back to fix a time.</p>
      <ErrorSummary id={summaryId} list={errorList} errors={errors} labels={demoLabels} tone="light" />
      <StepField label="Parent name" error={errors.Parent_Name} id={eid("Parent_Name")}>
        <input
          className={fieldClassLight}
          name="Parent_Name"
          type="text"
          autoComplete="name"
          maxLength={60}
          aria-invalid={errors.Parent_Name ? true : undefined}
          aria-describedby={described("Parent_Name")}
          onBlur={revalidate}
        />
      </StepField>
      <div className="grid grid-cols-[1.5fr_1fr] gap-3.5 max-sm:grid-cols-1">
        <StepField label="WhatsApp number" error={errors.WhatsApp_Number} id={eid("WhatsApp_Number")}>
          <input
            className={fieldClassLight}
            name="WhatsApp_Number"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={16}
            placeholder="+91 XXXXX XXXXX"
            aria-invalid={errors.WhatsApp_Number ? true : undefined}
            aria-describedby={described("WhatsApp_Number")}
            onBlur={revalidate}
          />
        </StepField>
        <StepField label="Child’s age" error={errors.Child_Age} id={eid("Child_Age")}>
          <input
            className={fieldClassLight}
            name="Child_Age"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            maxLength={2}
            aria-invalid={errors.Child_Age ? true : undefined}
            aria-describedby={described("Child_Age")}
            onBlur={revalidate}
          />
        </StepField>
      </div>
      <Honeypot />
      <ConsentField error={errors.consent} errId={eid("consent")} onChange={revalidate} tone="light" />
      <SendProblem status={status} tone="light" />
      <span className="justify-self-start">
        <SubmitButton status={status} idle="Book my free demo" busy="Booking your demo…" />
      </span>
    </form>
  );
}
