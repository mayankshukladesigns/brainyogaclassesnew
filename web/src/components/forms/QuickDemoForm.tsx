"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, WhatsAppIcon } from "@/components/icons";
import { GhostButton } from "@/components/ui/GhostButton";
import { demoSchema, type DemoFieldName } from "@/lib/enquiry-schema";
import { site } from "@/content/site";

/*
 * Homepage "Book a free demo class" form (Main.dc.html "START"), on the plum panel.
 * States: idle → sending → sent | failed | too many tries (SECURITY-PROMPT §3).
 * Validates on submit, then on blur once a submit has been tried. Posts JSON to
 * our own /api/enquiry (built in Phase 5); the browser never talks to FormSubmit.
 */
type Status = "idle" | "sending" | "sent" | "failed" | "limited";
type Errors = Partial<Record<DemoFieldName, string>>;

const fieldOrder: readonly DemoFieldName[] = ["Parent_Name", "WhatsApp_Number", "Child_Age", "consent"];
const labels: Record<DemoFieldName, string> = {
  Parent_Name: "Your name",
  WhatsApp_Number: "WhatsApp number",
  Child_Age: "Child’s age",
  consent: "Consent",
};

const fieldClass =
  "w-full rounded-[16px] border-2 border-transparent bg-white px-4 py-3.5 text-[17px] text-ink outline-none " +
  "focus:border-coral aria-invalid:border-peach";

function readForm(form: HTMLFormElement, startedAt: number) {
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

function validate(form: HTMLFormElement, startedAt: number) {
  const payload = readForm(form, startedAt);
  const result = demoSchema.safeParse(payload);
  const errors: Errors = {};
  if (!result.success) {
    for (const issue of result.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && (fieldOrder as readonly string[]).includes(key)) {
        errors[key as DemoFieldName] ??= issue.message;
      }
    }
  }
  return { result, errors };
}

export function QuickDemoForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [tried, setTried] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const startedAt = useRef(0);
  const doneRef = useRef<HTMLHeadingElement>(null);
  const sending = status === "sending";

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (status === "sent") doneRef.current?.focus();
  }, [status]);

  function focusFirstError(errs: Errors) {
    const first = fieldOrder.find((k) => errs[k]);
    if (!first || !formRef.current) return;
    const el = formRef.current.elements.namedItem(first);
    if (el instanceof HTMLElement) {
      el.focus();
      el.classList.remove("field-shake");
      void el.offsetWidth; // restart the one-off shake
      el.classList.add("field-shake");
    }
  }

  function revalidate() {
    if (!tried || !formRef.current) return;
    setErrors(validate(formRef.current, startedAt.current).errors);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending || !formRef.current) return;
    setTried(true);
    const { result, errors: errs } = validate(formRef.current, startedAt.current);
    setErrors(errs);
    if (!result.success) {
      focusFirstError(errs);
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(readForm(formRef.current, startedAt.current)),
      });
      if (res.status === 429) return setStatus("limited");
      const body: unknown = await res.json().catch(() => null);
      const ok = res.ok && typeof body === "object" && body !== null && (body as { ok?: unknown }).ok === true;
      // Phase 7: fire the GA `generate_lead` event here, only on success and only with consent.
      setStatus(ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  }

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

  const errorList = fieldOrder.filter((k) => errors[k]);
  const errId = (k: DemoFieldName) => `qd-${k}-error`;
  const described = (k: DemoFieldName) => (errors[k] ? errId(k) : undefined);

  return (
    <>
      <h3 className="text-[30px] leading-[1.15] font-bold tracking-[-0.5px] max-sm:text-[26px]">Book a free demo class</h3>
      <p className="mt-2.5 mb-6 text-[17px] leading-normal text-on-dark">
        Three details and we’ll call you back to fix a time.
      </p>

      <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-3" aria-describedby={errorList.length ? "qd-summary" : undefined}>
        {errorList.length > 0 && (
          <div id="qd-summary" role="alert" className="rounded-[16px] bg-white/10 px-4 py-3 text-[15px] text-white">
            <strong className="block">
              Please fix {errorList.length === 1 ? "1 thing" : `${errorList.length} things`}
            </strong>
            <ul className="m-0 mt-1 list-disc pl-5 text-on-dark">
              {errorList.map((k) => (
                <li key={k}>
                  {labels[k]}: {errors[k]}
                </li>
              ))}
            </ul>
          </div>
        )}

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
          {errors.Parent_Name && (
            <span id={errId("Parent_Name")} className="text-sm font-medium text-peach">
              {errors.Parent_Name}
            </span>
          )}
        </label>

        <div className="grid grid-cols-[1.6fr_1fr] gap-3 max-md:grid-cols-1">
          <label className="grid content-start gap-1.5 text-[15px] font-semibold">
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
            {errors.WhatsApp_Number && (
              <span id={errId("WhatsApp_Number")} className="text-sm font-medium text-peach">
                {errors.WhatsApp_Number}
              </span>
            )}
          </label>
          <label className="grid content-start gap-1.5 text-[15px] font-semibold">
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
            {errors.Child_Age && (
              <span id={errId("Child_Age")} className="text-sm font-medium text-peach">
                {errors.Child_Age}
              </span>
            )}
          </label>
        </div>

        {/* Honeypot: hidden from people and assistive tech; bots fill it in. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label>
            Leave this empty
            <input name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
          </label>
        </div>

        <div className="mt-1 grid gap-1.5">
          <label className="flex items-start gap-3 text-[15px] leading-snug text-on-dark">
            <input
              name="consent"
              type="checkbox"
              required
              className="mt-0.5 size-5 flex-none accent-coral"
              aria-invalid={errors.consent ? true : undefined}
              aria-describedby={described("consent")}
              onChange={revalidate}
            />
            <span>
              I’m the parent or guardian. Brain Yoga Classes may contact me by phone, WhatsApp or email about this
              request. See our{" "}
              <Link href="/privacy" className="font-semibold text-white underline underline-offset-2 hover:text-white">
                privacy notice
              </Link>
              .
            </span>
          </label>
          {errors.consent && (
            <span id={errId("consent")} className="text-sm font-medium text-peach">
              {errors.consent}
            </span>
          )}
        </div>

        {(status === "failed" || status === "limited") && (
          <div role="alert" className="rounded-[16px] bg-white px-4 py-3.5 text-[15px] leading-normal text-ink">
            {status === "failed" ? (
              <>
                <strong className="block text-base">Your request didn’t send</strong>
                Check your internet connection and try again, or reach us directly.
              </>
            ) : (
              <strong className="block text-base">
                Too many tries. Please wait a few minutes, or message us on WhatsApp.
              </strong>
            )}
            <span className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
              <a
                href={site.whatsappHref}
                className="inline-flex min-h-(--tap) items-center gap-2 rounded-pill bg-whatsapp px-4 font-semibold text-white no-underline hover:text-white"
              >
                <WhatsAppIcon size={18} /> WhatsApp us
              </a>
              <a href={site.phoneHref} className="font-semibold">
                Or call {site.phoneDisplay}
              </a>
            </span>
          </div>
        )}

        <button
          type="submit"
          disabled={sending}
          aria-disabled={sending}
          className="group mt-2 inline-flex min-h-(--tap) cursor-pointer items-center justify-between gap-3 rounded-pill border-0 bg-coral py-2.5 pr-2.5 pl-6 text-[17px] font-bold text-ink transition-transform duration-200 ease-soft hover:-translate-y-0.5 active:scale-[0.98] disabled:cursor-wait disabled:opacity-90 motion-reduce:hover:translate-y-0"
        >
          {sending ? "Booking your demo…" : status === "failed" ? "Try again" : "Book my free demo"}
          <span className="grid size-[38px] flex-none place-items-center rounded-pill bg-ink text-white transition-transform duration-200 ease-soft group-hover:rotate-45">
            {sending ? (
              <span aria-hidden="true" className="size-4 animate-spin rounded-pill border-2 border-white/40 border-t-white" />
            ) : (
              <ArrowUpRight size={16} />
            )}
          </span>
        </button>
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
