"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils";
import {
  formEmbedUrl,
  formViewUrl,
  site,
  whatsappHref,
  type SiteForm,
} from "@/lib/site";

export function GoogleFormCard({
  form,
  index = 0,
}: {
  form: SiteForm;
  index?: number;
}) {
  const [loaded, setLoaded] = useState(false);
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLElement | null>(null);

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

  // The overlay is a courtesy, not a gate: if Google's page never reports a
  // load (a hung request, a blocking extension), stop covering the frame.
  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 8000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <article
      ref={ref}
      className={cn("form-window group", inView && "is-in")}
      style={{ "--form-delay": `${index * 140}ms` } as CSSProperties}
    >
      <span className="form-rule" aria-hidden="true" />

      <header className="px-5 py-6 sm:px-7 sm:py-7">
        <div className="flex items-start justify-between gap-6">
          <p className="text-[0.6rem] tracking-[0.18em] text-ink/55">{form.n}</p>
          <a
            href={formViewUrl(form)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[0.6rem] font-bold tracking-[0.14em] uppercase text-ink/55 transition-colors hover:text-ink"
          >
            Open in Google Forms
            <span className="open-arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        </div>
        <h3 className="display mt-5 text-[clamp(1.35rem,2.2vw,1.7rem)] leading-tight">
          {form.name}
        </h3>
        <p className="mt-2 max-w-[40ch] text-[0.84rem] leading-[1.7] text-ink/66">
          {form.blurb}
        </p>
      </header>

      <div className="form-frame relative border-t border-line bg-white">
        <noscript>
          <style>{`.form-loading{display:none}.form-frame iframe{opacity:1}`}</style>
        </noscript>
        <div
          className={cn("form-loading", loaded && "form-loading-done")}
          aria-hidden="true"
        >
          <span className="form-loading-bar" />
          <span className="form-loading-label">Loading form</span>
        </div>

        <iframe
          src={formEmbedUrl(form)}
          title={`${form.name} - Forgexmedia`}
          loading="eager"
          onLoad={() => setLoaded(true)}
          style={{ height: form.frameHeight }}
          className={cn(
            "block w-full border-0 transition-opacity duration-500",
            loaded ? "opacity-100" : "opacity-0",
          )}
        />
        <p className="sr-only" aria-live="polite">
          {loaded ? `${form.name} is ready` : `Loading the ${form.name} form`}
        </p>
      </div>

      <p className="border-t border-line px-5 py-3 text-[0.68rem] leading-relaxed text-ink/55 sm:px-7">
        Form not loading?{" "}
        <a
          href={`mailto:${site.email}`}
          className="text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink"
        >
          Email us
        </a>{" "}
        or{" "}
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink"
        >
          WhatsApp
        </a>
        .
      </p>
    </article>
  );
}
