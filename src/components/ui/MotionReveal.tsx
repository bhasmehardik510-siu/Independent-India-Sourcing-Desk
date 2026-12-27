"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface MotionRevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Subtle, accessibility-safe scroll reveal for B2B sections and cards.
 * Keeps content immediately visible during SSR, without JS, when IntersectionObserver
 * is unavailable, and whenever the user prefers reduced motion.
 */
export function MotionReveal({
  children,
  className = "",
  delayMs = 0,
}: MotionRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [phase, setPhase] = useState<"idle" | "hidden" | "visible">("idle");

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof window === "undefined") {
      return;
    }

    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      return;
    }

    const rect = node.getBoundingClientRect();
    const isBelowFold = rect.top > window.innerHeight * 0.94;
    if (!isBelowFold) {
      return;
    }

    let frameId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setPhase("visible");
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
    );

    frameId = window.requestAnimationFrame(() => {
      setPhase("hidden");
      observer.observe(node);
    });

    return () => {
      window.cancelAnimationFrame(frameId);
      observer.disconnect();
    };
  }, []);

  const motionClasses =
    phase === "hidden"
      ? "opacity-0 translate-y-3"
      : phase === "visible"
        ? "opacity-100 translate-y-0 transition-[opacity,transform] duration-[380ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        : "";

  return (
    <div
      ref={ref}
      style={
        phase === "visible" && delayMs > 0
          ? { transitionDelay: `${delayMs}ms` }
          : undefined
      }
      className={`${motionClasses} ${className}`.trim()}
    >
      {children}
    </div>
  );
}

