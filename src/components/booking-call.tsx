"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { booking, site, whatsappHref } from "@/lib/site";
import { bookingMailto, sendBooking } from "@/lib/booking-delivery";

const emptySubscribe = () => () => {};

type CallType = (typeof booking.types)[number];

type Errors = Partial<
  Record<"date" | "time" | "service" | "name" | "email" | "phone", string>
>;

const pad = (value: number) => String(value).padStart(2, "0");
const ymd = (date: Date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

const weekdayLabels = ["S", "M", "T", "W", "T", "F", "S"];

function dateFromKey(key: string) {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function longDate(key: string) {
  return dateFromKey(key).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function timeTo24Hour(time: string) {
  const [clock, period] = time.split(" ");
  const [rawHour, minute] = clock.split(":").map(Number);
  const hour =
    period === "pm" && rawHour !== 12 ? rawHour + 12 : rawHour % 24;
  return `${pad(hour)}:${pad(minute)}`;
}

// Booking slots are wall-clock times in booking.timezone. Some calendar
// clients ignore a bare TZID that ships no VTIMEZONE block and read the value
// as UTC, landing the event five and a half hours late. Emit the instant as
// UTC instead - a trailing Z parses identically in every client.
function tzOffsetMinutes(utcMs: number, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour12: false,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).formatToParts(new Date(utcMs));
  const part = (type: string) =>
    Number(parts.find((p) => p.type === type)?.value ?? 0);
  // Read the wall-clock time back as if it were UTC, then diff against the
  // instant it was asked about.
  return (
    Date.UTC(
      part("year"),
      part("month") - 1,
      part("day"),
      part("hour") % 24,
      part("minute"),
    ) - utcMs
  );
}

// India keeps a fixed UTC+05:30 with no DST, so resolving the offset against
// the naive reading is exact.
function icsStamp(dateKey: string, time: string, addMinutes = 0) {
  const [year, month, day] = dateKey.split("-").map(Number);
  const [hour, minute] = timeTo24Hour(time).split(":").map(Number);
  const naive = Date.UTC(year, month - 1, day, hour, minute + addMinutes);
  const instant = new Date(naive - tzOffsetMinutes(naive, booking.timezone));
  return `${instant.toISOString().replace(/[-:]/g, "").split(".")[0]}Z`;
}

export function BookingCall() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const [view, setView] = useState<{ year: number; month: number } | null>(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [callType, setCallType] = useState<CallType>("Google Meet");
  const [service, setService] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);

  const today = useMemo(() => {
    if (!mounted) return null;
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }, [mounted]);

  const activeView = useMemo(
    () =>
      view ??
      (today ? { year: today.getFullYear(), month: today.getMonth() } : null),
    [view, today],
  );

  const monthLabel = activeView
    ? new Date(activeView.year, activeView.month, 1).toLocaleDateString("en-IN", {
        month: "long",
        year: "numeric",
      })
    : "";

  const cells = useMemo(() => {
    if (!activeView) return [] as (number | null)[];
    const firstWeekday = new Date(activeView.year, activeView.month, 1).getDay();
    const daysInMonth = new Date(
      activeView.year,
      activeView.month + 1,
      0,
    ).getDate();
    const list: (number | null)[] = Array.from(
      { length: firstWeekday },
      () => null,
    );
    for (let day = 1; day <= daysInMonth; day += 1) list.push(day);
    while (list.length % 7 !== 0) list.push(null);
    return list;
  }, [activeView]);

  const todayKey = today ? ymd(today) : "";
  const maxMonth = today
    ? new Date(today.getFullYear(), today.getMonth() + 6, 1)
    : null;

  const canGoBack =
    !!activeView &&
    !!today &&
    (activeView.year > today.getFullYear() ||
      (activeView.year === today.getFullYear() &&
        activeView.month > today.getMonth()));

  const canGoForward =
    !!activeView &&
    !!maxMonth &&
    (activeView.year < maxMonth.getFullYear() ||
      (activeView.year === maxMonth.getFullYear() &&
        activeView.month < maxMonth.getMonth()));

  const shiftMonth = (direction: -1 | 1) => {
    if (!activeView) return;
    const next = new Date(activeView.year, activeView.month + direction, 1);
    setView({ year: next.getFullYear(), month: next.getMonth() });
  };

  const reset = () => {
    setDone(false);
    setSelectedDate("");
    setSelectedTime("");
    setService("");
    setName("");
    setEmail("");
    setPhone("");
    setErrors({});
    setSendError(null);
    setView(null);
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: Errors = {};
    if (!selectedDate) next.date = "Pick a date.";
    if (!selectedTime) next.time = "Pick a time.";
    if (!service) next.service = "Choose a service.";
    if (!name.trim()) next.name = "Please add your name.";
    if (!email.trim()) next.email = "We need an email to confirm.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim()))
      next.email = "That email looks incomplete.";
    if (callType === "Phone call" && !phone.trim())
      next.phone = "Add a number for the call.";

    setErrors(next);
    setSendError(null);
    if (Object.keys(next).length > 0) return;

    setSending(true);
    try {
      const sent = await sendBooking({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        date: selectedDate,
        time: selectedTime,
        type: callType,
        service,
      });
      if (!sent) throw new Error("Delivery failed");
      setDone(true);
    } catch {
      setSendError("We could not reach our mail service just now.");
    } finally {
      setSending(false);
    }
  };

  const bookingWhatsApp = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
    `Hi Forgexmedia, I've booked a strategy call for ${longDate(selectedDate)} at ${selectedTime} IST (${callType}) about ${service}. - ${name}`,
  )}`;

  const bookingEmail = bookingMailto({
    name,
    email,
    phone,
    date: selectedDate,
    time: selectedTime,
    type: callType,
    service,
  });

  const downloadCalendar = () => {
    if (!selectedDate || !selectedTime) return;
    const start = icsStamp(selectedDate, selectedTime);
    const end = icsStamp(selectedDate, selectedTime, 30);

    const stamp = `${new Date().toISOString().replace(/[-:]/g, "").split(".")[0]}Z`;
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Forgexmedia//Strategy Call//EN",
      "CALSCALE:GREGORIAN",
      "BEGIN:VEVENT",
      `UID:${Date.now()}@forgexmedia`,
      `DTSTAMP:${stamp}`,
      `DTSTART:${start}`,
      `DTEND:${end}`,
      "SUMMARY:Forgexmedia strategy call",
      `DESCRIPTION:30-minute strategy call (${callType}) about ${service}.`,
      `LOCATION:${callType}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const url = URL.createObjectURL(
      new Blob([ics], { type: "text/calendar;charset=utf-8" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "forgexmedia-strategy-call.ics";
    link.click();
    URL.revokeObjectURL(url);
  };

  if (done) {
    return (
      <div className="gradient-ink relative overflow-hidden border border-paper/15 text-paper">
        <div className="relative z-10 flex flex-col gap-8 p-6 md:p-10">
          <div>
            <p className="eyebrow text-crimson">Slot selected</p>
            <h3 className="display mt-5 max-w-[20ch] text-[clamp(1.9rem,3.2vw,2.9rem)]">
              Your slot is ready.
            </h3>
            <p className="lede lede-light mt-4 max-w-xl">
              Your request has reached our inbox. Send the same details on
              WhatsApp if you want it confirmed faster - we will email the{" "}
              {callType === "Google Meet"
                ? "Google Meet link"
                : "call details"}{" "}
              to {email} before the call.
            </p>
          </div>

          <dl className="grid gap-x-8 gap-y-5 border-t border-paper/15 pt-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Date", value: longDate(selectedDate) },
              { label: "Time", value: `${selectedTime} IST` },
              { label: "Format", value: callType },
              { label: "Service", value: service },
            ].map((item) => (
              <div key={item.label}>
                <dt className="text-[0.52rem] tracking-[0.18em] uppercase text-paper/45">
                  {item.label}
                </dt>
                <dd className="mt-1.5 text-[0.82rem] leading-snug">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-wrap gap-3 border-t border-paper/15 pt-6">
            <a
              href={bookingWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Confirm on WhatsApp
            </a>
            <button
              type="button"
              onClick={downloadCalendar}
              className="btn border-paper/25 text-paper hover:bg-paper hover:text-ink"
            >
              Add to calendar
            </button>
            <button
              type="button"
              onClick={reset}
              className="btn border-transparent text-paper/60 hover:text-paper"
            >
              Book another
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="gradient-ink relative overflow-hidden border border-paper/15 text-paper">
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-paper/15 px-6 py-5">
        <div>
          <p className="text-[0.52rem] tracking-[0.2em] uppercase text-crimson">
            Book a strategy call
          </p>
          <p className="mt-1 text-[0.82rem] text-paper/65">
            Free 30-minute call. No deck, no pressure.
          </p>
        </div>
        <p className="text-[0.55rem] tracking-[0.14em] uppercase text-paper/55">
          {booking.note} · {booking.hours}
        </p>
      </div>

      <form
        onSubmit={submit}
        noValidate
        className="relative z-10 grid lg:grid-cols-12"
      >
        {/* Calendar */}
        <div className="border-b border-paper/12 p-6 lg:col-span-7 lg:border-r lg:border-b-0 md:p-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[0.58rem] tracking-[0.18em] whitespace-nowrap uppercase text-paper/60">
              1. Pick a date
            </p>
            <div className="flex w-full items-center justify-between gap-2 sm:w-auto sm:justify-end">
              <button
                type="button"
                onClick={() => shiftMonth(-1)}
                disabled={!canGoBack}
                aria-label="Previous month"
                className="flex h-8 w-8 items-center justify-center border border-paper/20 text-paper/70 transition-colors hover:border-crimson hover:text-paper disabled:cursor-not-allowed disabled:opacity-25"
              >
                ←
              </button>
              <span className="min-w-[9.5rem] text-center text-[0.72rem] tracking-[0.06em]">
                {monthLabel}
              </span>
              <button
                type="button"
                onClick={() => shiftMonth(1)}
                disabled={!canGoForward}
                aria-label="Next month"
                className="flex h-8 w-8 items-center justify-center border border-paper/20 text-paper/70 transition-colors hover:border-crimson hover:text-paper disabled:cursor-not-allowed disabled:opacity-25"
              >
                →
              </button>
            </div>
          </div>

          {!mounted ? (
            <div className="mt-6 flex min-h-[16rem] items-center justify-center border border-paper/10 text-[0.7rem] tracking-[0.14em] uppercase text-paper/40">
              Loading calendar…
            </div>
          ) : (
            <>
              <div className="mt-6 grid grid-cols-7 gap-1.5">
                {weekdayLabels.map((label, i) => (
                  <span
                    key={`${label}-${i}`}
                    className="pb-2 text-center text-[0.5rem] tracking-[0.1em] uppercase text-paper/40"
                  >
                    {label}
                  </span>
                ))}
                {cells.map((day, index) => {
                  if (!day)
                    return <span key={`empty-${index}`} aria-hidden="true" />;
                  const dateKey = `${activeView?.year}-${pad((activeView?.month ?? 0) + 1)}-${pad(day)}`;
                  const disabled = dateKey < todayKey;
                  const selected = dateKey === selectedDate;
                  return (
                    <button
                      key={dateKey}
                      type="button"
                      disabled={disabled}
                      aria-pressed={selected}
                      onClick={() => {
                        setSelectedDate(dateKey);
                        setErrors((prev) => ({ ...prev, date: undefined }));
                      }}
                      className={
                        selected
                          ? "flex aspect-square items-center justify-center bg-crimson text-[0.78rem] font-bold text-[#fbf6ec]"
                          : "flex aspect-square items-center justify-center border border-paper/12 text-[0.78rem] text-paper/80 transition-colors hover:border-crimson hover:text-paper disabled:cursor-not-allowed disabled:opacity-20"
                      }
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
              <p className="mt-4 text-[0.58rem] text-paper/45">
                Available every day. All times IST.
              </p>
              {errors.date ? (
                <p className="mt-2 border-l-2 border-crimson pl-2 text-[0.66rem] text-paper">
                  {errors.date}
                </p>
              ) : null}
            </>
          )}
        </div>

        {/* Details */}
        <div className="p-6 lg:col-span-5 md:p-8">
          <p className="text-[0.58rem] tracking-[0.18em] uppercase text-paper/60 sm:flex sm:h-8 sm:items-center">
            2. Pick a time
          </p>
          <div className="mt-4 grid grid-cols-3 gap-1.5">
            {booking.times.map((time) => {
              const selected = time === selectedTime;
              return (
                <button
                  key={time}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setSelectedTime(time);
                    setErrors((prev) => ({ ...prev, time: undefined }));
                  }}
                  className={
                    selected
                      ? "border border-crimson bg-crimson px-1 py-2.5 text-[0.66rem] font-bold text-[#fbf6ec]"
                      : "border border-paper/15 px-1 py-2.5 text-[0.66rem] text-paper/75 transition-colors hover:border-crimson hover:text-paper"
                  }
                >
                  {time}
                </button>
              );
            })}
          </div>
          {errors.time ? (
            <p className="mt-2 border-l-2 border-crimson pl-2 text-[0.66rem] text-paper">
              {errors.time}
            </p>
          ) : null}

          <p className="mt-6 text-[0.58rem] tracking-[0.18em] uppercase text-paper/60">
            3. How should we meet?
          </p>
          <div className="mt-3 grid grid-cols-2 gap-1.5">
            {booking.types.map((type) => {
              const selected = type === callType;
              return (
                <button
                  key={type}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setCallType(type)}
                  className={
                    selected
                      ? "flex items-center justify-center gap-2 border border-crimson bg-crimson px-2 py-3 text-[0.66rem] font-bold text-[#fbf6ec]"
                      : "flex items-center justify-center gap-2 border border-paper/15 px-2 py-3 text-[0.66rem] text-paper/70 transition-colors hover:border-crimson hover:text-paper"
                  }
                >
                  {type === "Google Meet" ? (
                    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true" fill="none">
                      <rect x="1.5" y="4" width="9" height="8" stroke="currentColor" strokeWidth="1.2" />
                      <path d="M10.5 7l4-2v6l-4-2z" stroke="currentColor" strokeWidth="1.2" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" aria-hidden="true" fill="none">
                      <path
                        d="M3 3.5c0 5 4.5 9.5 9.5 9.5l1-2.6-2.9-1.1-1 1.2a8.4 8.4 0 0 1-3.1-3.1l1.2-1L6.6 3.5z"
                        stroke="currentColor"
                        strokeWidth="1.2"
                      />
                    </svg>
                  )}
                  {type}
                </button>
              );
            })}
          </div>

          <div className="mt-5">
            <label htmlFor="booking-name" className="text-[0.52rem] tracking-[0.16em] uppercase text-paper/50">
              Your name <span className="text-crimson">*</span>
            </label>
            <input
              id="booking-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              autoComplete="name"
              placeholder="Name"
              className="field-dark mt-1"
              aria-invalid={Boolean(errors.name)}
            />
            {errors.name ? (
              <p className="mt-1.5 border-l-2 border-crimson pl-2 text-[0.64rem] text-paper">
                {errors.name}
              </p>
            ) : null}
          </div>

          <div className="mt-4">
            <label htmlFor="booking-email" className="text-[0.52rem] tracking-[0.16em] uppercase text-paper/50">
              Email <span className="text-crimson">*</span>
            </label>
            <input
              id="booking-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              placeholder="Email"
              className="field-dark mt-1"
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email ? (
              <p className="mt-1.5 border-l-2 border-crimson pl-2 text-[0.64rem] text-paper">
                {errors.email}
              </p>
            ) : null}
          </div>

          {callType === "Phone call" ? (
            <div className="mt-4">
              <label htmlFor="booking-phone" className="text-[0.52rem] tracking-[0.16em] uppercase text-paper/50">
                Phone number <span className="text-crimson">*</span>
              </label>
              <input
                id="booking-phone"
                type="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                autoComplete="tel"
                placeholder="Phone number"
                className="field-dark mt-1"
                aria-invalid={Boolean(errors.phone)}
              />
              {errors.phone ? (
                <p className="mt-1.5 border-l-2 border-crimson pl-2 text-[0.64rem] text-paper">
                  {errors.phone}
                </p>
              ) : null}
            </div>
          ) : null}

          <div className="mt-4">
            <label htmlFor="booking-service" className="text-[0.52rem] tracking-[0.16em] uppercase text-paper/50">
              Select a service <span className="text-crimson">*</span>
            </label>
            <select
              id="booking-service"
              value={service}
              onChange={(event) => {
                setService(event.target.value);
                setErrors((prev) => ({ ...prev, service: undefined }));
              }}
              className="field-dark mt-1"
              aria-invalid={Boolean(errors.service)}
            >
              <option value="" disabled>
                Select a service
              </option>
              {booking.services.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
            {errors.service ? (
              <p className="mt-1.5 border-l-2 border-crimson pl-2 text-[0.64rem] text-paper">
                {errors.service}
              </p>
            ) : null}
          </div>

          <button
            type="submit"
            disabled={sending}
            className="btn btn-primary mt-6 w-full justify-between disabled:cursor-wait disabled:opacity-70"
          >
            {sending ? "Sending…" : "Book my free call"}
            <span aria-hidden="true">↗</span>
          </button>

          {sendError ? (
            <div
              role="alert"
              className="mt-3 border-l-2 border-crimson pl-3 text-[0.7rem] leading-relaxed text-paper"
            >
              <p>{sendError} Your details are filled in below - send them either
                way and we will confirm your slot.</p>
              {selectedDate && selectedTime ? (
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5">
                  <a
                    href={bookingWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border-b border-paper/40 pb-0.5 font-bold transition-colors hover:border-paper"
                  >
                    Send on WhatsApp
                    <span aria-hidden="true">↗</span>
                  </a>
                  <a
                    href={bookingEmail}
                    className="inline-flex items-center gap-1.5 border-b border-paper/40 pb-0.5 font-bold transition-colors hover:border-paper"
                  >
                    Send by email
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              ) : null}
            </div>
          ) : null}

          {/* Honeypot: hidden from real visitors, filled by bots */}
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="absolute -left-[9999px] h-px w-px opacity-0"
          />

          <p className="mt-3 text-[0.6rem] leading-relaxed text-paper/45">
            Prefer to type? Use the forms below, or{" "}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-paper/75 underline decoration-crimson underline-offset-4 hover:text-paper"
            >
              message us on WhatsApp
            </a>
            .
          </p>
        </div>
      </form>
    </div>
  );
}
