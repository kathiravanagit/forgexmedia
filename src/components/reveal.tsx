"use client";

import {
  useEffect,
  useRef,
  type ElementType,
  type ReactNode,
} from "react";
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
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    el.style.setProperty("--reveal-y", `${y}px`);
    el.style.setProperty("--reveal-duration", `${duration}s`);
    el.style.setProperty("--reveal-delay", `${delay}s`);
    el.dataset.revealReady = "true";

    if (!("IntersectionObserver" in window)) {
      el.dataset.revealed = "true";
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.revealed = "true";
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay, duration, y]);

  return (
    <Tag ref={ref} className={cn("reveal-on-scroll", className)}>
      {children}
    </Tag>
  );
}
