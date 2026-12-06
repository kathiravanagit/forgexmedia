"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { site, whatsappHref } from "@/lib/site";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

const CORE_SERVICES = ["Personal Branding", "Digital Marketing"];

function GoogleFormLink() {
  return (
    <a
      href={site.googleFormUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group mx-1 inline-flex items-center gap-1.5 border border-crimson bg-crimson px-3 py-1.5 text-[0.85rem] leading-none font-bold tracking-[0.02em] text-[#fbf6ec] transition-colors hover:border-crimson-deep hover:bg-crimson-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
    >
      Google Form
      <span className="arrow-move" aria-hidden="true">
        ↗
      </span>
    </a>
  );
}

export function ContactForm() {
  const searchParams = useSearchParams();
  const requestedService = searchParams.get("service") ?? "";
  const coreMatch = CORE_SERVICES.find(
    (item) => item.toLowerCase() === requestedService.toLowerCase(),
  );
  // Every other service on the site is delivered under digital marketing, so a
  // link from those pages still lands with a usable selection.
  const [service, setService] = useState(
    coreMatch ?? (requestedService ? "Digital Marketing" : ""),
  );
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const next: Errors = {};
    if (!name) next.name = "Please tell us your name.";
    if (!email) next.email = "We need an email to reply to.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
      next.email = "That email address looks incomplete.";
    if (!message) next.message = "A sentence about the project is enough.";

    setErrors(next);
    setSendError(null);
    if (Object.keys(next).length > 0) return;

    setSending(true);
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "enquiry",
          name,
          email,
          message,
          brand: String(data.get("brand") ?? "").trim(),
          phone: String(data.get("phone") ?? "").trim(),
          service: String(data.get("service") ?? "").trim(),
          budget: String(data.get("budget") ?? "").trim(),
          website: String(data.get("website") ?? ""),
        }),
      });
      if (!response.ok) throw new Error(`Request failed: ${response.status}`);
      setSent(true);
    } catch {
      setSendError(
        "We could not send that just now. Please try again, or message us on WhatsApp.",
      );
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <div className="flex min-h-104 flex-col justify-between border border-line bg-card p-8 md:p-10">
        <div>
          <p className="eyebrow text-crimson">Request received</p>
          <h3 className="display mt-6 text-[clamp(1.9rem,3.2vw,2.6rem)]">
            Thank you - we&apos;ll take it from here.
          </h3>
          <p className="lede mt-5 max-w-md">
            We read every enquiry ourselves and reply within one working day.
            If it is urgent, message us on WhatsApp and we will pick it up
            sooner.
          </p>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            Continue on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setSent(false)}
            className="btn btn-ghost"
          >
            Send another
          </button>
        </div>
        {site.googleFormUrl ? (
          <div className="mt-8 border-t border-line pt-6">
            <p className="eyebrow text-crimson">After WhatsApp</p>
            <p className="mt-4 max-w-lg text-[0.95rem] leading-[2.1] text-ink">
              Fill this <GoogleFormLink /> to connect with us. We&apos;ll reach
              out to you.
            </p>
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="relative grid gap-x-8 gap-y-2 sm:grid-cols-2"
    >
      <div className="sm:col-span-1">
        <label htmlFor="name" className="eyebrow text-ink/62">
          Your name <span className="text-crimson">*</span>
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Name"
          className="field mt-2"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
        />
        {errors.name ? (
          <p id="name-error" className="mt-2 text-[0.7rem] text-crimson">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div className="sm:col-span-1">
        <label htmlFor="email" className="eyebrow text-ink/62">
          Email <span className="text-crimson">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="Email address"
          className="field mt-2"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
        {errors.email ? (
          <p id="email-error" className="mt-2 text-[0.7rem] text-crimson">
            {errors.email}
          </p>
        ) : null}
      </div>

      <div className="sm:col-span-1">
        <label htmlFor="brand" className="eyebrow text-ink/62">
          Brand / company
        </label>
        <input
          id="brand"
          name="brand"
          type="text"
          autoComplete="organization"
          placeholder="Brand / company"
          className="field mt-2"
        />
      </div>

      <div className="sm:col-span-1">
        <label htmlFor="phone" className="eyebrow text-ink/62">
          Phone / WhatsApp
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="Phone number"
          className="field mt-2"
        />
      </div>

      <div className="sm:col-span-1">
        <label htmlFor="service" className="eyebrow text-ink/62">
          What do you need?
        </label>
        <select
          id="service"
          name="service"
          className="field mt-2"
          value={service}
          onChange={(event) => setService(event.target.value)}
        >
          <option value="" disabled>
            Select a service
          </option>
          <option value="Personal Branding">Personal Branding</option>
          <option value="Digital Marketing">Digital Marketing</option>
          <option value="Not sure yet">Not sure yet</option>
        </select>
      </div>

      <div className="sm:col-span-1">
        <label htmlFor="budget" className="eyebrow text-ink/62">
          Monthly budget
        </label>
        <select id="budget" name="budget" className="field mt-2" defaultValue="">
          <option value="" disabled>
            Select a range
          </option>
          <option value="₹50K">₹50K</option>
          <option value="₹50K – ₹1L">₹50K – ₹1L</option>
          <option value="₹1L – ₹2L">₹1L – ₹2L</option>
          <option value="₹2L – ₹3L">₹2L – ₹3L</option>
          <option value="Project based">Project based</option>
        </select>
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="message" className="eyebrow text-ink/62">
          The short version <span className="text-crimson">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          placeholder="Who you are, what you sell, and what you want to grow."
          className="field mt-2 resize-none"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message ? (
          <p id="message-error" className="mt-2 text-[0.7rem] text-crimson">
            {errors.message}
          </p>
        ) : null}
      </div>

      {/* Honeypot: hidden from real visitors, filled by bots */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-px w-px opacity-0"
      />

      {sendError ? (
        <p
          role="alert"
          className="mt-4 border-l-2 border-crimson pl-3 text-[0.78rem] leading-relaxed text-crimson sm:col-span-2"
        >
          {sendError}
        </p>
      ) : null}

      <div className="mt-6 flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={sending}
          className="btn btn-primary group disabled:cursor-wait disabled:opacity-70"
        >
          {sending ? "Sending…" : "Send enquiry"}
          <span className="arrow-move" aria-hidden="true">
            ↗
          </span>
        </button>
        <p className="max-w-xs text-[0.68rem] leading-relaxed tracking-[0.02em] text-ink/60">
          We reply within one working day. No lists, no sequences - a person
          writes back.
        </p>
      </div>

      {site.googleFormUrl ? (
        <div className="relative mt-8 overflow-hidden border border-line bg-card p-6 sm:col-span-2 md:p-8">
          <span
            className="absolute inset-x-0 top-0 h-[3px] bg-crimson"
            aria-hidden="true"
          />
          <p className="eyebrow text-crimson">Prefer a form?</p>
          <p className="mt-4 max-w-xl text-[1.02rem] leading-[2.1] text-ink">
            Fill this <GoogleFormLink /> to connect with us. We&apos;ll reach
            out to you.
          </p>
        </div>
      ) : null}
    </form>
  );
}
