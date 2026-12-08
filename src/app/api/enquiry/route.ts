import { NextResponse } from "next/server";
import { deliver } from "@/lib/mailer";

// Booking requests from the site are delivered to this inbox. Enquiries now go
// through the Google Forms linked from the contact page.
//
// Delivery runs through src/lib/mailer.ts (Resend first, FormSubmit as a
// spare). If every relay is down the submission is written to the function log
// instead of being dropped.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const LIMITS = {
  name: 120,
  email: 254,
  brand: 160,
  phone: 40,
  service: 80,
  budget: 80,
  message: 4000,
  date: 40,
  time: 40,
  type: 40,
} as const;

type Kind = "enquiry" | "booking";

function text(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

// Best-effort burst limit. Serverless instances do not share memory, so this
// only guards the instance that receives the hit - enough to blunt a flood.
const recent = new Map<string, number[]>();
function isLimited(ip: string) {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const list = (recent.get(ip) ?? []).filter((at) => now - at < windowMs);
  if (list.length >= 5) {
    recent.set(ip, list);
    return true;
  }
  list.push(now);
  recent.set(ip, list);
  if (recent.size > 500) recent.clear();
  return false;
}

function fail(error: string, status: number, errors?: Record<string, string>) {
  return NextResponse.json({ ok: false, error, errors }, { status });
}

// If the relay is unreachable the lead is not lost: the full submission is
// written to the function log so it can be recovered from the dashboard.
function logUndelivered(subject: string, fields: Record<string, string>) {
  console.error(
    "[enquiry] undelivered submission - recover from this log line:",
    JSON.stringify({ subject, fields }),
  );
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isLimited(ip)) {
    return fail("Too many attempts. Please wait a few minutes.", 429);
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return fail("Invalid request.", 400);
  }

  // Honeypot: a real visitor never sees this field.
  if (text(body.website, 200)) {
    return NextResponse.json({ ok: true });
  }

  const kind: Kind = body.kind === "booking" ? "booking" : "enquiry";
  const name = text(body.name, LIMITS.name);
  const email = text(body.email, LIMITS.email);

  const errors: Record<string, string> = {};
  if (!name) errors.name = "Name is required.";
  if (!email) errors.email = "Email is required.";
  else if (!EMAIL_PATTERN.test(email)) errors.email = "Email looks incomplete.";

  let fields: Record<string, string>;
  let subject: string;

  if (kind === "booking") {
    const date = text(body.date, LIMITS.date);
    const time = text(body.time, LIMITS.time);
    const service = text(body.service, LIMITS.service);
    const type = text(body.type, LIMITS.type);
    const phone = text(body.phone, LIMITS.phone);
    if (!date) errors.date = "Date is required.";
    if (!time) errors.time = "Time is required.";
    if (!service) errors.service = "Service is required.";
    if (type === "Phone call" && !phone)
      errors.phone = "Phone number is required for a phone call.";

    fields = {
      Name: name,
      Email: email,
      Phone: phone || "-",
      Date: date,
      Time: time ? `${time} IST` : "-",
      Format: type || "-",
      Service: service || "-",
    };
    subject = `Strategy call - ${name} - ${date} ${time}`;
  } else {
    const message = text(body.message, LIMITS.message);
    const brand = text(body.brand, LIMITS.brand);
    const phone = text(body.phone, LIMITS.phone);
    const service = text(body.service, LIMITS.service);
    const budget = text(body.budget, LIMITS.budget);
    if (!message) errors.message = "A short message is required.";

    fields = {
      Name: name,
      Email: email,
      Brand: brand || "-",
      Phone: phone || "-",
      Service: service || "-",
      Budget: budget || "-",
      Message: message,
    };
    subject = `Website enquiry - ${name}${service ? ` - ${service}` : ""}`;
  }

  if (Object.keys(errors).length > 0) {
    return fail("Please check the highlighted fields.", 400, errors);
  }

  const result = await deliver(subject, fields, email);
  if (result.ok) {
    return NextResponse.json({ ok: true, via: result.via });
  }

  logUndelivered(subject, fields);
  return fail(
    "We could not reach our mail service just now. Your details are filled in - send them on WhatsApp or by email and we will confirm.",
    502,
  );
}
