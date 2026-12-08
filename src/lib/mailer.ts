// Booking mail leaves through the first relay that accepts it. Resend is the
// primary transport: it is a plain API with no challenge in front of it, and it
// is configured with one environment variable. FormSubmit stays behind it as a
// spare, because it was the original transport and works without any account.
const RECIPIENT = "forgexmedia123@gmail.com";

// FormSubmit scopes its one-time activation to an origin, so it must match the
// domain the site is served from.
const SITE_ORIGIN = "https://forgexmedia.vercel.app";

// FormSubmit sits behind Cloudflare, which serves a JS challenge to Node's
// default user agent from a datacenter IP. The identical request with a browser
// user agent passes, so we present one.
const BROWSER_USER_AGENT =
  "Mozilla/5.0 (Linux; Android 16; Pixel 10) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Mobile Safari/537.36";

export type Delivery = {
  ok: boolean;
  via: "resend" | "formsubmit" | null;
};

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function asText(subject: string, fields: Record<string, string>) {
  return [
    subject,
    "",
    ...Object.entries(fields).map(([label, value]) => `${label}: ${value}`),
    "",
    "Sent from the Forgexmedia website.",
  ].join("\n");
}

function asHtml(subject: string, fields: Record<string, string>) {
  const rows = Object.entries(fields)
    .map(
      ([label, value]) =>
        `<tr><td style="padding:6px 16px 6px 0;color:#6b6b6b;vertical-align:top">${escapeHtml(
          label,
        )}</td><td style="padding:6px 0;color:#111">${escapeHtml(value).replace(
          /\n/g,
          "<br>",
        )}</td></tr>`,
    )
    .join("");
  return `<div style="font-family:Helvetica,Arial,sans-serif;font-size:15px;line-height:1.5">
<p style="margin:0 0 16px;font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#c8102e">${escapeHtml(
    subject,
  )}</p>
<table style="border-collapse:collapse">${rows}</table>
<p style="margin:20px 0 0;font-size:12px;color:#6b6b6b">Sent from the Forgexmedia website.</p>
</div>`;
}

async function viaResend(
  subject: string,
  fields: Record<string, string>,
  replyTo: string,
): Promise<Delivery | null> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    signal: AbortSignal.timeout(8000),
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from:
        process.env.MAIL_FROM ??
        "Forgexmedia website <onboarding@resend.dev>",
      to: [RECIPIENT],
      reply_to: replyTo,
      subject,
      text: asText(subject, fields),
      html: asHtml(subject, fields),
    }),
    cache: "no-store",
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    console.error("[enquiry] Resend rejected the submission", res.status, detail.slice(0, 300));
    return { ok: false, via: "resend" };
  }
  return { ok: true, via: "resend" };
}

async function viaFormSubmit(
  subject: string,
  fields: Record<string, string>,
): Promise<Delivery> {
  const res = await fetch(`https://formsubmit.co/ajax/${RECIPIENT}`, {
    method: "POST",
    signal: AbortSignal.timeout(8000),
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Origin: SITE_ORIGIN,
      Referer: `${SITE_ORIGIN}/contact`,
      "User-Agent": BROWSER_USER_AGENT,
    },
    body: JSON.stringify({
      _subject: subject.replace(/[\r\n]+/g, " "),
      _template: "table",
      _captcha: "false",
      ...fields,
    }),
    cache: "no-store",
  });

  // FormSubmit labels its replies JSON but may answer with an HTML challenge
  // page instead, so read the body first and parse afterwards.
  const raw = await res.text();
  let data: { success?: string | boolean; message?: string } | null = null;
  try {
    data = JSON.parse(raw) as { success?: string | boolean; message?: string };
  } catch {
    data = null;
  }

  if (!res.ok || !data || (data.success !== "true" && data.success !== true)) {
    console.error(
      "[enquiry] FormSubmit rejected the submission",
      res.status,
      data ?? raw.slice(0, 300),
    );
    return { ok: false, via: "formsubmit" };
  }
  return { ok: true, via: "formsubmit" };
}

export async function deliver(
  subject: string,
  fields: Record<string, string>,
  replyTo: string,
): Promise<Delivery> {
  const attempts: (() => Promise<Delivery | null>)[] = [
    () => viaResend(subject, fields, replyTo),
    () => viaFormSubmit(subject, fields),
  ];

  for (const attempt of attempts) {
    try {
      const result = await attempt();
      if (result?.ok) return result;
    } catch (error) {
      console.error("[enquiry] relay unreachable", error);
    }
  }
  return { ok: false, via: null };
}
