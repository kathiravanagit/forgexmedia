"use client";

import { useSyncExternalStore } from "react";
import { GoogleFormCard } from "@/components/google-form-card";
import { googleForms } from "@/lib/site";

function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
}

function readService() {
  return (
    new URLSearchParams(window.location.search).get("service")?.trim().slice(0, 60) ??
    ""
  );
}

export function EnquiryForms() {
  // Read the ?service= hint without useSearchParams: that hook suspends the
  // tree during prerendering, which kept the forms out of the first HTML.
  const service = useSyncExternalStore(subscribe, readService, () => "");

  return (
    <div>
      {service ? (
        <p className="mb-6 border-t border-ink/20 pt-4 text-[0.82rem] leading-relaxed text-ink/70">
          You came from{" "}
          <span className="font-bold text-ink">{service}</span>. Pick it in the
          form&apos;s service question so we can prepare.
        </p>
      ) : null}
      <div
        className={
          googleForms.length > 1
            ? "grid gap-6 lg:grid-cols-2 xl:gap-8"
            : "grid max-w-2xl gap-6"
        }
      >
        {googleForms.map((form, i) => (
          <GoogleFormCard key={form.formId} form={form} index={i} />
        ))}
      </div>
    </div>
  );
}
