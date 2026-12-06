"use client";

import { useState, type ReactNode } from "react";
import { Section } from "@/components/sections/Section";
import { site } from "@/content/site";
import { workshopNames, workshopSchema } from "@/lib/enquiry-schema";
import {
  ConsentField,
  ErrorSummary,
  FieldError,
  Honeypot,
  SendProblem,
  errorIds,
  fieldClass,
  useEnquiryForm,
  type Status,
} from "@/components/forms/form-kit";

/*
 * /workshops hero sign-up and the "coming soon" tickets (Workshops.dc.html,
 * WorkshopsStates.dc.html). "Remind me about this one" marks a workshop; the
 * picks travel with the "Notify me" email (form "workshop-notify"), so the
 * two parts share state here.
 */
export type WorkshopCard = {
  category: string;
  name: (typeof workshopNames)[number];
  description: string;
  duration: string;
  /** Tailwind background class for the ticket stub. */
  stub: string;
  art: ReactNode;
};

type Field = "Email_Subscription" | "consent";
const fieldOrder: readonly Field[] = ["Email_Subscription", "consent"];
const labels: Record<Field, string> = { Email_Subscription: "Your email address", consent: "Consent" };
const { errId, summaryId } = errorIds("ws");
const waRemind = `${site.whatsappHref}?text=${encodeURIComponent("Please tell me when Brain Yoga workshops open")}`;

function BellIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
      <path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0" />
    </svg>
  );
}

function NotifyButton({ status }: { status: Status }) {
  const sending = status === "sending";
  const locked = sending || status === "pending";
  return (
    <button
      type="submit"
      disabled={locked}
      aria-disabled={locked}
      className={`inline-flex min-h-[54px] cursor-pointer items-center justify-center gap-2.5 rounded-pill border-0 bg-coral px-6 text-[17px] font-bold text-ink transition-transform duration-200 ease-soft hover:-translate-y-0.5 active:scale-[0.98] motion-reduce:hover:translate-y-0 ${sending ? "disabled:cursor-wait" : "disabled:cursor-default"}`}
    >
      {sending ? (
        <span aria-hidden="true" className="size-4 animate-spin rounded-pill border-2 border-ink/30 border-t-ink" />
      ) : (
        <BellIcon />
      )}
      {sending ? "Sending…" : status === "pending" ? "Sent" : status === "failed" ? "Try again" : "Notify me"}
    </button>
  );
}

export function WorkshopsInteractive({ intro, cards }: { intro: ReactNode; cards: readonly WorkshopCard[] }) {
  const [picks, setPicks] = useState<string[]>([]);
  const { status, errors, errorList, formRef, doneRef, onSubmit, revalidate } = useEnquiryForm({
    fieldOrder,
    read: (form: HTMLFormElement, startedAt: number) => {
      const data = new FormData(form);
      return {
        form: "workshop-notify" as const,
        Email_Subscription: String(data.get("Email_Subscription") ?? ""),
        Workshops: workshopNames.filter((n) => picks.includes(n)),
        consent: data.get("consent") === "on",
        website: String(data.get("website") ?? ""),
        startedAt,
      };
    },
    schema: workshopSchema,
  });
  const toggle = (name: string) => setPicks((p) => (p.includes(name) ? p.filter((x) => x !== name) : [...p, name]));
  const remindText = picks.length
    ? `We’ll remind you about: ${workshopNames.filter((n) => picks.includes(n)).join(", ")}.${
        status === "sent" ? "" : " Add your email above so we can reach you."
      }`
    : "";

  return (
    <>
      {/* Hero */}
      <section className="px-(--gutter) pb-[88px] max-md:pb-16">
        <div className="mx-auto grid max-w-site grid-cols-[1.1fr_1fr] items-center gap-14 max-md:grid-cols-1 max-md:gap-10">
          {intro}
          <div
            id="notify"
            className="scroll-mt-6 rounded-[36px] bg-ink p-10 text-white max-md:p-7 max-sm:rounded-md max-sm:p-[22px]"
          >
            <h2 className="m-0 text-[34px] leading-[1.1] font-extrabold tracking-[-0.8px] max-sm:text-[28px]">
              Be the first to know!
            </h2>
            <p className="mt-2.5 mb-6 text-[17px] leading-[1.55] text-on-dark">
              Subscribe to get early-bird discounts and launch notifications.
            </p>
            {status === "sent" ? (
              <div role="status" className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className="grid size-12 flex-none place-items-center rounded-pill bg-mint text-2xl font-extrabold text-ink"
                >
                  ✓
                </span>
                <div>
                  <h3 ref={doneRef} tabIndex={-1} className="m-0 text-[22px] font-extrabold focus:outline-none">
                    You’re on the list
                  </h3>
                  <p className="mt-1.5 mb-0 text-base leading-[1.55] text-on-dark">
                    Thank you! We will notify you as soon as workshops open.
                  </p>
                </div>
              </div>
            ) : (
              <form
                ref={formRef}
                onSubmit={onSubmit}
                noValidate
                className="grid gap-3"
                aria-describedby={errorList.length ? summaryId : undefined}
              >
                <ErrorSummary id={summaryId} list={errorList} errors={errors} labels={labels} />
                <label htmlFor="ws-email" className="text-[15px] font-semibold">
                  Your email address
                </label>
                <div className="grid grid-cols-[1fr_auto] gap-2.5 max-sm:grid-cols-1">
                  <input
                    id="ws-email"
                    className={fieldClass}
                    name="Email_Subscription"
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    placeholder="Enter your email address"
                    aria-invalid={errors.Email_Subscription ? true : undefined}
                    aria-describedby={errors.Email_Subscription ? errId("Email_Subscription") : undefined}
                    onBlur={revalidate}
                  />
                  <NotifyButton status={status} />
                </div>
                <FieldError id={errId("Email_Subscription")} message={errors.Email_Subscription} />
                <Honeypot />
                <ConsentField error={errors.consent} errId={errId("consent")} onChange={revalidate} />
                <SendProblem status={status} />
                <p className="m-0 text-[15px] text-on-dark">
                  Prefer WhatsApp?{" "}
                  <a href={waRemind} className="font-semibold text-white hover:text-white">
                    Message us
                  </a>{" "}
                  and we’ll tell you there.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Something amazing is brewing */}
      <Section tone="paper" doodles="form" labelledBy="brew-h" padding="py-24 max-md:py-20">
        <div className="mb-12 grid grid-cols-[1fr_1.1fr] items-end gap-14 max-md:grid-cols-1 max-md:gap-5">
          <h2
            id="brew-h"
            className="m-0 text-[56px] leading-[1.05] font-extrabold tracking-[-1.5px] text-balance max-md:text-[40px] max-sm:text-[32px] max-sm:tracking-[-0.8px]"
          >
            Something amazing is brewing!
          </h2>
          <p className="m-0 text-[19px] leading-[1.6] text-[#3E3352] max-sm:text-lg">
            We are currently designing hands-on workshops and seasonal bootcamps that bring together mathematics, creative
            arts, and mindfulness. Stay tuned!
          </p>
        </div>
        <h3 className="mt-0 mb-1.5 text-[28px] font-extrabold tracking-[-0.6px] max-sm:text-2xl">What’s in the pipeline</h3>
        <p className="mt-0 mb-6 text-[17px] text-text">
          A sneak peek of the exciting, high-value workshops we are currently building for your kids:
        </p>
        <div className="grid gap-5">
          {cards.map((card) => {
            const on = picks.includes(card.name);
            return (
              <article
                key={card.name}
                className="grid grid-cols-[200px_1fr] overflow-hidden rounded-md border-3 border-ink bg-white max-[700px]:grid-cols-1"
              >
                <div
                  className={`relative grid place-items-center border-r-3 border-dashed border-ink ${card.stub} max-[700px]:min-h-[140px] max-[700px]:border-r-0 max-[700px]:border-b-3`}
                >
                  {card.art}
                  <span className="absolute top-4 left-4 rounded-pill bg-white px-3 py-1 text-sm font-bold">{card.category}</span>
                </div>
                <div className="grid gap-2.5 px-8 py-7 max-sm:px-5 max-sm:py-6">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <h4 className="m-0 text-[28px] leading-[1.1] font-extrabold tracking-[-0.6px] max-sm:text-2xl">{card.name}</h4>
                    <span className="flex-none rotate-[-4deg] rounded-[8px] border-2 border-red-ink px-3 py-0.5 font-hand text-xl text-red-ink">
                      coming soon
                    </span>
                  </div>
                  <p className="m-0 max-w-[620px] text-[17px] leading-[1.6] text-text">{card.description}</p>
                  <div className="mt-1.5 flex flex-wrap items-center justify-between gap-3.5">
                    <span className="inline-flex items-center gap-2 text-base font-bold">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                        <rect x="3" y="5" width="18" height="16" rx="3" />
                        <path d="M3 10h18M8 3v4M16 3v4" />
                      </svg>
                      {card.duration}
                    </span>
                    {status !== "sent" && (
                      <button
                        type="button"
                        aria-pressed={on}
                        onClick={() => toggle(card.name)}
                        className={`min-h-(--tap) cursor-pointer rounded-pill border-2 border-ink px-[18px] py-[11px] text-[15.5px] font-semibold text-ink ${
                          on ? "bg-mint" : "bg-white hover:bg-lavender-50"
                        }`}
                      >
                        {on ? "✓ We’ll remind you" : "Remind me about this one"}
                        <span className="sr-only">: {card.name}</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <p aria-live="polite" className="mt-[18px] mb-0 min-h-[22px] text-base text-text">
          {remindText}{" "}
          {picks.length > 0 && status !== "sent" && (
            <a href="#notify" className="font-semibold">
              Go to the email box
            </a>
          )}
        </p>
      </Section>
    </>
  );
}
