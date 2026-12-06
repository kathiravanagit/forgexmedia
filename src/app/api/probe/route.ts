import { NextResponse } from "next/server";

// TEMPORARY diagnostic. Deleted after the 403 cause is identified.
const TARGET = "https://formsubmit.co/ajax/sandysanthosh41061@gmail.com";

const BROWSER_UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36";

type Result = Record<string, string | undefined>;

async function hit(label: string, init: RequestInit): Promise<Result> {
  try {
    const res = await fetch(TARGET, init);
    const body = await res.text();
    return {
      label,
      status: String(res.status),
      server: res.headers.get("server") ?? undefined,
      cfRay: res.headers.get("cf-ray") ?? undefined,
      contentType: res.headers.get("content-type") ?? undefined,
      body: body.slice(0, 180) || "(empty)",
    };
  } catch (error) {
    return { label, error: String(error) };
  }
}

export async function POST() {
  const json = JSON.stringify({
    _subject: "probe",
    _template: "table",
    _captcha: "false",
    name: "Probe",
    email: "probe@example.com",
    message: "probe",
  });
  const form = new URLSearchParams({
    _subject: "probe",
    _template: "table",
    _captcha: "false",
    name: "Probe",
    email: "probe@example.com",
    message: "probe",
  }).toString();

  const jsonHeaders = {
    "Content-Type": "application/json",
    Accept: "application/json",
    Origin: "https://forgexmedia.com",
    Referer: "https://forgexmedia.com/contact",
  };

  // GET first: if even a plain GET is 403, the source IP is being blocked outright.
  const results: Result[] = [];
  results.push(
    await hit("GET formsubmit.co", {
      method: "GET",
      headers: { Origin: "https://forgexmedia.com" },
      cache: "no-store",
    }),
  );
  results.push(
    await hit("POST json + our headers", {
      method: "POST",
      headers: jsonHeaders,
      body: json,
      cache: "no-store",
    }),
  );
  results.push(
    await hit("POST form-encoded", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Origin: "https://forgexmedia.com",
        Referer: "https://forgexmedia.com/contact",
      },
      body: form,
      cache: "no-store",
    }),
  );
  results.push(
    await hit("POST json + browser UA", {
      method: "POST",
      headers: { ...jsonHeaders, "User-Agent": BROWSER_UA },
      body: json,
      cache: "no-store",
    }),
  );

  console.log("[probe]", JSON.stringify(results));
  return NextResponse.json(results);
}
