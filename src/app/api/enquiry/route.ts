import { NextResponse } from "next/server";

// Enquiries and bookings from the site forms are delivered to this inbox.
const RECIPIENT = "sandysanthosh41061@gmail.com";
const FORMSUBMIT_URL = `https://formsubmit.co/ajax/${RECIPIENT}`;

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

  try {
    const res = await fetch(FORMSUBMIT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        // FormSubmit treats a POST without these as if it came from a local
        // HTML file and refuses it. They must look like a real web origin.
        Origin: "https://forgexmedia.com",
        Referer: "https://forgexmedia.com/contact",
      },
      body: JSON.stringify({
        _subject: subject.replace(/[\r\n]+/g, " "),
        _template: "table",
        _captcha: "false",
        ...fields,
      }),
      cache: "no-store",
    });
    const data = (await res.json().catch(() => null)) as {
      success?: string | boolean;
      message?: string;
    } | null;

    if (!res.ok || !data || (data.success !== "true" && data.success !== true)) {
      console.error("[enquiry] FormSubmit rejected the submission", res.status, data);
      if (typeof data?.message === "string" && /activ/i.test(data.message)) {
        console.error(
          "[enquiry] ACTION REQUIRED: FormSubmit needs a one-time activation. " +
            "Open the sandysanthosh41061@gmail.com inbox and click the " +
            "'Activate Form' link. Submissions fail until that is done.",
        );
      }
      return fail(
        "We could not send that just now. Please try again or message us on WhatsApp.",
        502,
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[enquiry] delivery failed", error);
    return fail(
      "We could not send that just now. Please try again or message us on WhatsApp.",
      502,
    );
  }
}
