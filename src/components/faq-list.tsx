import { faqs } from "@/lib/site";

export function FaqList() {
  return (
    <div className="border-t border-line">
      {faqs.map((item, i) => (
        <details key={item.q} className="group border-b border-line">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
            <span className="flex gap-4">
              <span className="mt-1 text-[0.6rem] tracking-[0.16em] text-ink">
                0{i + 1}
              </span>
              <span className="display text-[1.1rem] leading-snug md:text-[1.35rem]">
                {item.q}
              </span>
            </span>
            <span
              aria-hidden="true"
              className="relative mt-1 flex h-5 w-5 shrink-0 items-center justify-center"
            >
              <span className="absolute h-px w-4 bg-ink" />
              <span className="absolute h-4 w-px bg-ink transition-transform duration-300 group-open:rotate-90 group-open:opacity-0" />
            </span>
          </summary>
          <div className="max-w-2xl pb-7 pl-[2.4rem] text-[0.88rem] leading-[1.75] text-ink/70">
            {item.a}
          </div>
        </details>
      ))}
    </div>
  );
}
