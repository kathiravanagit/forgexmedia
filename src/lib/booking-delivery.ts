import { site } from "@/lib/site";

export type BookingPayload = {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  type: string;
  service: string;
};

export function bookingSubject(payload: BookingPayload) {
  return `Strategy call - ${payload.name} - ${payload.date} ${payload.time}`;
}

// The booking panel posts to our own route, which relays the mail. If that
// fails the visitor is offered the same details as a ready-to-send email or a
// WhatsApp message, so a slot is never lost to a relay outage.
export async function sendBooking(payload: BookingPayload) {
  try {
    const res = await fetch("/api/enquiry", {
      method: "POST",
      signal:
        typeof AbortSignal !== "undefined" && "timeout" in AbortSignal
          ? AbortSignal.timeout(20000)
          : undefined,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ kind: "booking", ...payload }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export function bookingMailto(payload: BookingPayload) {
  const body = [
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    payload.phone ? `Phone: ${payload.phone}` : null,
    `Date: ${payload.date}`,
    `Time: ${payload.time} IST`,
    `Format: ${payload.type}`,
    `Service: ${payload.service}`,
  ]
    .filter(Boolean)
    .join("\n");
  return `mailto:${site.email}?subject=${encodeURIComponent(
    bookingSubject(payload),
  )}&body=${encodeURIComponent(body)}`;
}
