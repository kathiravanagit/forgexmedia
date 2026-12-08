import { cn } from "@/lib/utils";

export type HeadlineLine = {
  text: string;
  accent?: boolean;
};

type SplitHeadingProps = {
  lines: (HeadlineLine | string)[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3";
};

export function SplitHeading({
  lines,
  className,
  lineClassName,
  delay = 0.12,
  as: Tag = "h1",
}: SplitHeadingProps) {
  return (
    <Tag className={cn("display", className)}>
      {lines.map((line, i) => {
        const item = typeof line === "string" ? { text: line } : line;
        return (
          <span
            key={`${item.text}-${i}`}
            className="-mb-[0.18em] block overflow-hidden pb-[0.18em]"
          >
            <span
              data-line-inner
              className={cn("split-heading-line block", item.accent && "text-crimson", lineClassName)}
              style={{ animationDelay: `${delay + i * 0.085}s` }}
            >
              {item.text}
            </span>
          </span>
        );
      })}
    </Tag>
  );
}
