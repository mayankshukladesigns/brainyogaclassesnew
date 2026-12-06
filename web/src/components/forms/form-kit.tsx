"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import type { z } from "zod";
import { ArrowUpRight, WhatsAppIcon } from "@/components/icons";
import { site } from "@/content/site";
import { trackEvent } from "@/lib/analytics";

/*
 * Shared parts of every enquiry form on the plum panels (homepage, class pages,
 * Daycare; Contact and Admissions in Phase 5).
 *
 * States: idle → sending → sent | pending | failed | too many tries (SECURITY-PROMPT §3).
 * "pending" is the server's 202: FormSubmit was slow, the server is still sending. The form
 * says so and locks the button, so a parent doesn't send the same request twice.
 * Validates on submit, then on blur/change once a submit has been tried.
 * Posts JSON to our own /api/enquiry; the browser never talks to FormSubmit.
 * On error: a summary (role=alert), a message under each field, focus moves to
 * the first wrong field and it shakes once (2px, 200ms; none with reduced motion).
 */
export type Status = "idle" | "sending" | "sent" | "pending" | "failed" | "limited";

export const fieldClass =
  "w-full rounded-[16px] border-2 border-transparent bg-white px-4 py-3.5 text-[17px] text-ink outline-none " +
  "focus:border-coral aria-invalid:border-peach";

export const labelClass = "grid content-start gap-1.5 text-[15px] font-semibold";

/** Fields on white panels (Contact, Admissions): lavender outline, coral on focus, red when wrong. */
export const fieldClassLight =
  "w-full rounded-[16px] border-2 border-field-border bg-white px-4 py-3.5 text-[17px] text-ink outline-none " +
  "focus:border-coral aria-invalid:border-error";

export const labelClassLight = "grid content-start gap-1.5 text-[15.5px] font-semibold";

/** Which panel a form sits on: plum ("dark") or white ("light"). */
export type Tone = "dark" | "light";

type Options<F extends string> = {
  /** Field names in the order they appear (summary order, first error to focus). */
  fieldOrder: readonly F[];
  /** Reads the form into the JSON body sent to /api/enquiry. */
  read: (form: HTMLFormElement, startedAt: number) => Record<string, unknown>;
  schema: z.ZodType;
};

export function useEnquiryForm<F extends string>({ fieldOrder, read, schema }: Options<F>) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<Record<F, string>>>({});
  const [tried, setTried] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const startedAt = useRef(0);
  const doneRef = useRef<HTMLHeadingElement>(null);
  /** Multi-step forms: the fields re-checked on blur (the current step); null = all. */
  const scope = useRef<readonly F[] | null>(null);
  const sending = status === "sending";

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (status === "sent") doneRef.current?.focus();
  }, [status]);

  function validate(form: HTMLFormElement) {
    const result = schema.safeParse(read(form, startedAt.current));
    const errs: Partial<Record<F, string>> = {};
    if (!result.success) {
      for (const issue of result.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && (fieldOrder as readonly string[]).includes(key)) {
          errs[key as F] ??= issue.message;
        }
      }
    }
    return { ok: result.success, errs };
  }

  function focusFirstError(errs: Partial<Record<F, string>>) {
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

  function onlyIn(errs: Partial<Record<F, string>>, fields: readonly F[] | null) {
    if (!fields) return errs;
    const out: Partial<Record<F, string>> = {};
    for (const k of fields) if (errs[k]) out[k] = errs[k];
    return out;
  }

  function revalidate() {
    if (!tried || !formRef.current) return;
    setErrors(onlyIn(validate(formRef.current).errs, scope.current));
  }

  /**
   * Multi-step forms: checks only these fields (the current step). Shows their
   * errors, focuses the first one and returns false if any is wrong.
   */
  function checkFields(fields: readonly F[]): boolean {
    if (!formRef.current) return false;
    setTried(true);
    scope.current = fields;
    const stepErrs = onlyIn(validate(formRef.current).errs, fields);
    setErrors(stepErrs);
    if (Object.keys(stepErrs).length === 0) return true;
    focusFirstError(stepErrs);
    return false;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending || status === "pending" || !formRef.current) return;
    setTried(true);
    scope.current = null;
    const { ok, errs } = validate(formRef.current);
    setErrors(errs);
    if (!ok) {
      focusFirstError(errs);
      return;
    }
    setStatus("sending");
    const body = read(formRef.current, startedAt.current);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (res.status === 429) return setStatus("limited");
      const reply: unknown = await res.json().catch(() => null);
      const sent = res.ok && typeof reply === "object" && reply !== null && (reply as { ok?: unknown }).ok === true;
      if (sent) {
        // Only the form type and the allow-listed program; never what the parent typed.
        trackEvent("generate_lead", {
          form_type: typeof body.form === "string" ? body.form : undefined,
          program: typeof body.Program === "string" ? body.Program : undefined,
        });
      }
      setStatus(sent ? (res.status === 202 ? "pending" : "sent") : "failed");
    } catch {
      setStatus("failed");
    }
  }

  const errorList = fieldOrder.filter((k) => errors[k]);

  return { status, errors, errorList, sending, formRef, doneRef, onSubmit, revalidate, checkFields };
}

/** Ids for a field's error message, so inputs can point at it with aria-describedby. */
export function errorIds(prefix: string) {
  return {
    errId: (k: string) => `${prefix}-${k}-error`,
    summaryId: `${prefix}-summary`,
  };
}

export function ErrorSummary<F extends string>({
  id,
  list,
  errors,
  labels,
  tone = "dark",
}: {
  id: string;
  list: readonly F[];
  errors: Partial<Record<F, string>>;
  labels: Record<F, string>;
  tone?: Tone;
}) {
  if (list.length === 0) return null;
  const light = tone === "light";
  return (
    <div
      id={id}
      role="alert"
      className={`rounded-[16px] px-4 py-3 text-[15px] ${light ? "bg-error-bg text-ink" : "bg-white/10 text-white"}`}
    >
      <strong className="block">Please fix {list.length === 1 ? "1 thing" : `${list.length} things`}</strong>
      <ul className={`m-0 mt-1 list-disc pl-5 ${light ? "text-text" : "text-on-dark"}`}>
        {list.map((k) => (
          <li key={k}>
            {labels[k]}: {errors[k]}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function FieldError({ id, message, tone = "dark" }: { id: string; message?: string; tone?: Tone }) {
  if (!message) return null;
  return (
    <span id={id} className={`text-sm font-medium ${tone === "light" ? "text-error" : "text-peach"}`}>
      {message}
    </span>
  );
}

/** Honeypot: hidden from people and assistive tech; bots fill it in. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Leave this empty
        <input name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}

/** Consent tick (SECURITY-PROMPT draft wording; awaiting the client's approval). */
export function ConsentField({
  error,
  errId,
  onChange,
  tone = "dark",
}: {
  error?: string;
  errId: string;
  onChange: () => void;
  tone?: Tone;
}) {
  const light = tone === "light";
  return (
    <div className="mt-1 grid gap-1.5">
      <label className={`flex items-start gap-3 text-[15px] leading-snug ${light ? "text-text" : "text-on-dark"}`}>
        <input
          name="consent"
          type="checkbox"
          required
          className="mt-0.5 size-5 flex-none accent-coral"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errId : undefined}
          onChange={onChange}
        />
        <span>
          I’m the parent or guardian. Brain Yoga Classes may contact me by phone, WhatsApp or email about this request.
          See our{" "}
          <Link
            href="/privacy"
            className={`font-semibold underline underline-offset-2 ${light ? "text-ink" : "text-white hover:text-white"}`}
          >
            privacy notice
          </Link>
          .
        </span>
      </label>
      <FieldError id={errId} message={error} tone={tone} />
    </div>
  );
}

/**
 * "Didn't send" / "Too many tries" box, with WhatsApp and call as a way out.
 * For "pending" (slow FormSubmit) it is a calm status box instead: the request is on its way.
 */
export function SendProblem({
  status,
  tone = "dark",
  title = "Your request didn’t send",
  text = "Check your internet connection and try again, or reach us directly.",
  waLabel = "WhatsApp us",
}: {
  status: Status;
  tone?: Tone;
  title?: string;
  text?: string;
  waLabel?: string;
}) {
  if (status !== "failed" && status !== "limited" && status !== "pending") return null;
  const pending = status === "pending";
  const bg = tone === "light" ? (pending ? "bg-lavender-tint" : "bg-error-bg") : "bg-white";
  return (
    <div role={pending ? "status" : "alert"} className={`rounded-[16px] px-4 py-3.5 text-[15px] leading-normal text-ink ${bg}`}>
      {pending ? (
        <>
          <strong className="block text-base">Your request is on its way</strong>
          It’s taking a little longer than usual to reach us, so there’s no need to send it again. If you don’t hear
          from us soon, message us on WhatsApp.
        </>
      ) : status === "failed" ? (
        <>
          <strong className="block text-base">{title}</strong>
          {text}
        </>
      ) : (
        <strong className="block text-base">Too many tries. Please wait a few minutes, or message us on WhatsApp.</strong>
      )}
      <span className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
        <a
          href={site.whatsappHref}
          className="inline-flex min-h-(--tap) items-center gap-2 rounded-pill bg-whatsapp px-4 font-semibold text-white no-underline hover:text-white"
        >
          <WhatsAppIcon size={18} /> {waLabel}
        </a>
        <a href={site.phoneHref} className="font-semibold">
          Or call {site.phoneDisplay}
        </a>
      </span>
    </div>
  );
}

/** Coral submit pill: locks and shows a spinner while sending; stays locked once the request is on its way. */
export function SubmitButton({
  status,
  idle,
  busy,
}: {
  status: Status;
  idle: string;
  busy: string;
}) {
  const sending = status === "sending";
  const locked = sending || status === "pending";
  return (
    <button
      type="submit"
      disabled={locked}
      aria-disabled={locked}
      className={`group mt-2 inline-flex min-h-(--tap) cursor-pointer items-center justify-between gap-3 rounded-pill border-0 bg-coral py-2.5 pr-2.5 pl-6 text-[17px] font-bold text-ink transition-transform duration-200 ease-soft hover:-translate-y-0.5 active:scale-[0.98] disabled:opacity-90 motion-reduce:hover:translate-y-0 ${sending ? "disabled:cursor-wait" : "disabled:cursor-default"}`}
    >
      {sending ? busy : status === "pending" ? "Request sent" : status === "failed" ? "Try again" : idle}
      <span className="grid size-[38px] flex-none place-items-center rounded-pill bg-ink text-white transition-transform duration-200 ease-soft group-hover:rotate-45">
        {sending ? (
          <span aria-hidden="true" className="size-4 animate-spin rounded-pill border-2 border-white/40 border-t-white" />
        ) : (
          <ArrowUpRight size={16} />
        )}
      </span>
    </button>
  );
}
