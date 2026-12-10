"use client";

import { useEffect } from "react";
import type Lenis from "lenis";

let activeLenis: Lenis | null = null;

/**
 * Scroll the page via the active Lenis instance when available so smooth-scroll
 * state stays synchronized with programmatic jumps (such as walkthrough tabs).
 */
export function scrollToPosition(top: number, immediate = false) {
  if (typeof window === "undefined") return;
  if (activeLenis) {
    activeLenis.scrollTo(top, {
      immediate,
      ...(immediate ? {} : { duration: 0.6 }),
    });
    return;
  }
  window.scrollTo({
    top,
    behavior: immediate ? "auto" : "smooth",
  });
}

export function LenisDesktopProvider() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isDesktopFinePointer =
      window.matchMedia("(pointer: fine)").matches &&
      window.innerWidth >= 1024;

    if (prefersReducedMotion || !isDesktopFinePointer) {
      return;
    }

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    void (async () => {
      const [{ default: LenisCtor }, { getGsap }] = await Promise.all([
        import("lenis"),
        import("@/lib/gsap"),
      ]);
      if (cancelled) return;

      const { gsap, ScrollTrigger } = getGsap();

      const lenis = new LenisCtor({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });

      activeLenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);

      const tick = (time: number) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      cleanup = () => {
        if (activeLenis === lenis) {
          activeLenis = null;
        }
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return null;
}
