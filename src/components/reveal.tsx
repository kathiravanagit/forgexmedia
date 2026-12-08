import type { CSSProperties, ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

type RevealProps = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  delay?: number;
  y?: number;
  duration?: number;
};

export function Reveal({
  children,
  className,
  as: Tag = "div",
  delay = 0,
  y = 26,
  duration = 1,
}: RevealProps) {
  return (
    <Tag
      className={cn("reveal-on-scroll", className)}
      style={{
        "--reveal-y": `${y}px`,
        "--reveal-duration": `${duration}s`,
        "--reveal-delay": `${delay}s`,
      } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
