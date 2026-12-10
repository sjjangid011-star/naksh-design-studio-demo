"use client";

import { useEffect, useState, type ReactNode } from "react";
import { m } from "motion/react";

const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1] as const;

interface MotionRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function MotionReveal({
  children,
  delay = 0,
  className = "",
}: MotionRevealProps) {
  const clampedDelaySec = Math.min(Math.max(delay, 0), 0.18);

  return (
    <m.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.4,
        delay: clampedDelaySec,
        ease: ARCHITECTURAL_EASE,
      }}
      className={className}
    >
      {children}
    </m.div>
  );
}

interface ImageRevealProps {
  children: ReactNode;
  className?: string;
}

export function ImageReveal({ children, className = "" }: ImageRevealProps) {
  const [enableDesktopWipe, setEnableDesktopWipe] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isDesktop = window.innerWidth >= 1024;
    if (!reducedMotion && isDesktop) {
      const raf = requestAnimationFrame(() => setEnableDesktopWipe(true));
      return () => cancelAnimationFrame(raf);
    }
  }, []);

  if (!enableDesktopWipe) {
    return <div className={className}>{children}</div>;
  }

  return (
    <m.div
      initial={{ clipPath: "inset(0 0 8% 0)" }}
      whileInView={{ clipPath: "inset(0 0 0% 0)" }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.7, ease: ARCHITECTURAL_EASE }}
      className={className}
    >
      {children}
    </m.div>
  );
}
