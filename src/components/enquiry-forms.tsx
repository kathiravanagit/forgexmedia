"use client";

import { useSearchParams } from "next/navigation";
import { GoogleFormCard } from "@/components/google-form-card";
import { googleForms } from "@/lib/site";

export function EnquiryForms() {
  const params = useSearchParams();
  const service = (params.get("service") ?? "").trim().slice(0, 60);

  return (
    <div>
      {service ? (
        <p className="mb-6 border-t border-ink/20 pt-4 text-[0.82rem] leading-relaxed text-ink/70">
          You came from{" "}
          <span className="font-bold text-ink">{service}</span>. Pick it in the
          form&apos;s service question so we can prepare.
        </p>
      ) : null}
      <div className="grid gap-6 lg:grid-cols-2 xl:gap-8">
        {googleForms.map((form, i) => (
          <GoogleFormCard key={form.formId} form={form} index={i} />
        ))}
      </div>
    </div>
  );
}
