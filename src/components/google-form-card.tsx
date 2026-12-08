"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { formViewUrl, type SiteForm } from "@/lib/site";

export function GoogleFormCard({
  form,
  index = 0,
}: {
  form: SiteForm;
  index?: number;
}) {
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLAnchorElement | null>(null);

  // Draw the rule only when the card is actually in the viewport, so the
  // entrance happens where the visitor can see it.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      ref={ref}
      href={formViewUrl(form)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "form-window group flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
        inView && "is-in",
      )}
      style={{ "--form-delay": `${index * 140}ms` } as CSSProperties}
    >
      <span className="form-rule" aria-hidden="true" />

      <div className="flex flex-1 flex-col px-5 py-6 sm:px-7 sm:py-7">
        <div className="flex items-start justify-between gap-6">
          <p className="text-[0.6rem] tracking-[0.18em] text-ink/55">{form.n}</p>
          <span className="inline-flex items-center gap-1.5 text-[0.6rem] font-bold tracking-[0.14em] uppercase text-ink/55">
            Google Forms
            <span className="open-arrow" aria-hidden="true">
              ↗
            </span>
          </span>
        </div>

        <h3 className="display mt-5 text-[clamp(1.35rem,2.2vw,1.7rem)] leading-tight">
          {form.name}
        </h3>
        <p className="mt-2 max-w-[40ch] text-[0.84rem] leading-[1.7] text-ink/66">
          {form.blurb}
        </p>

        <span className="btn btn-primary mt-7 w-full justify-between">
          Open the form
          <span className="open-arrow" aria-hidden="true">
            ↗
          </span>
        </span>

        <p className="mt-3 text-[0.6rem] leading-relaxed text-ink/50">
          Opens in a new tab.
        </p>
      </div>
    </a>
  );
}
