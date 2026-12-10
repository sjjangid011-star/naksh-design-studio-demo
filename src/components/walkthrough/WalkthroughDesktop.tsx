"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import {
  WALKTHROUGH_STOPS,
  WALKTHROUGH_TRANSITION_EASING,
  WALKTHROUGH_TRANSITION_MS,
} from "@/data/walkthrough";
import { ASSETS } from "@/data/assets";
import { getGsap } from "@/lib/gsap";
import { scrollToPosition } from "@/lib/lenis";
import { getWhatsAppUrl } from "@/lib/siteConfig";
import { Button } from "@/components/ui/Button";
import { TextLink } from "@/components/ui/TextLink";
import { trackEvent } from "@/lib/analytics";

const WalkthroughDollhouse = dynamic(
  () =>
    import("@/components/walkthrough/WalkthroughDollhouse").then(
      (mod) => mod.WalkthroughDollhouse
    ),
  { ssr: false }
);

export function WalkthroughDesktop() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const tabFillRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const scrollProgressRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const completedSentRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);
  const [canvasReady, setCanvasReady] = useState(false);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        setInView(entries.some((e) => e.isIntersecting));
      },
      { rootMargin: "200px 0px" }
    );
    io.observe(el);

    const { gsap, ScrollTrigger } = getGsap();
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        pin: pinRef.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
          const total = WALKTHROUGH_STOPS.length;
          const raw = self.progress * total;
          const idx = Math.min(total - 1, Math.floor(raw));
          const local = Math.max(0, Math.min(1, raw - idx));

          tabFillRefs.current.forEach((bar, i) => {
            if (!bar) return;
            if (i < idx) {
              bar.style.transform = "scaleX(1)";
            } else if (i === idx) {
              bar.style.transform = `scaleX(${local.toFixed(4)})`;
            } else {
              bar.style.transform = "scaleX(0)";
            }
          });

          setActiveIndex((prev) => (prev === idx ? prev : idx));

          if (idx === total - 1 && !completedSentRef.current) {
            completedSentRef.current = true;
            trackEvent("walkthrough_complete");
          }
        },
      });
    }, sectionRef);

    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      ctx.revert();
    };
  }, []);

  const jumpToStop = (index: number) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const startY = rect.top + window.scrollY;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetProgress = (index + 0.22) / WALKTHROUGH_STOPS.length;
    const targetY = startY + targetProgress * scrollable;

    scrollToPosition(targetY, false);
    setActiveIndex(index);
  };

  const activeStop = WALKTHROUGH_STOPS[activeIndex] ?? WALKTHROUGH_STOPS[0];

  return (
    <section
      id="walkthrough"
      ref={sectionRef}
      aria-label="Scroll-driven apartment walkthrough"
      className="relative h-[600vh] border-t border-line bg-paper"
    >
      <div
        ref={pinRef}
        className="flex h-[100svh] max-h-[100svh] w-full flex-col overflow-hidden pt-[72px]"
      >
        {/* Main split stage: ~58% architectural 3D dollhouse left, ~42% photographic panel right */}
        <div className="grid min-h-0 flex-1 grid-cols-12 overflow-hidden">
          {/* Left 7 cols: 3D Cutaway Dollhouse */}
          <div
            onPointerMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              if (rect.width <= 0 || rect.height <= 0) return;
              pointerRef.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
              pointerRef.current.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
            }}
            onPointerLeave={() => {
              pointerRef.current.x = 0;
              pointerRef.current.y = 0;
            }}
            className="relative col-span-7 h-full min-h-0 overflow-hidden border-r border-line bg-paper-2"
          >
            {/* Poster-first fallback backing until WebGL canvas mounts */}
            <div
              aria-hidden="true"
              className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${
                canvasReady ? "opacity-0 pointer-events-none" : "opacity-30"
              }`}
            >
              <picture className="block h-full w-full">
                <source srcSet={ASSETS.walkthrough01.desktop.src} type="image/avif" />
                <img
                  src={ASSETS.walkthrough01.desktop.src.replace(/\.avif$/, ".webp")}
                  alt=""
                  className="h-full w-full object-cover"
                />
              </picture>
            </div>

            <div
              className={`h-full w-full transition-opacity duration-500 ${
                canvasReady ? "opacity-100" : "opacity-0"
              }`}
            >
              <WalkthroughDollhouse
                activeIndex={activeIndex}
                scrollProgressRef={scrollProgressRef}
                pointerRef={pointerRef}
                inView={inView}
                onReady={() => setCanvasReady(true)}
              />
            </div>

            <div className="pointer-events-none absolute left-5 bottom-4 border border-line bg-paper px-3 py-1.5 text-[13px] text-ink-2">
              Architectural model · 3BHK layout study
            </div>
          </div>

          {/* Right 5 cols: Animated room copy + synchronized cross-fading 4:3 still */}
          <div className="col-span-5 flex h-full min-h-0 flex-col justify-between overflow-hidden bg-paper px-7 py-5 lg:px-9 xl:px-14 xl:py-8">
            <div className="shrink-0">
              <AnimatePresence mode="wait" initial={false}>
                <m.div
                  key={activeStop.room}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[14px] font-medium text-laterite tabular-nums">
                      {activeStop.code}
                    </span>
                    <span className="text-[14px] text-ink-2">
                      {activeStop.room}
                    </span>
                  </div>

                  <h2 className="mt-2.5 text-h2 font-medium text-ink xl:mt-3">
                    {activeStop.heading}
                  </h2>
                  <p className="mt-2 max-w-md text-body text-ink-2 xl:mt-3">
                    {activeStop.line}
                  </p>

                  {activeStop.isCtaStop ? (
                    <div className="mt-4 flex flex-wrap items-center gap-2.5 xl:mt-6 xl:gap-3">
                      <Button href="/contact">Book a free consultation</Button>
                      <Button href={getWhatsAppUrl()} variant="whatsapp" external>
                        WhatsApp us
                      </Button>
                    </div>
                  ) : null}
                </m.div>
              </AnimatePresence>
            </div>

            {/* Container-query sized exact 4:3 still frame so it never overflows shorter desktop viewports */}
            <div className="mt-4 flex min-h-0 w-full flex-1 items-end [container-type:size]">
              <div className="relative aspect-[4/3] w-[min(100cqw,calc(100cqh*4/3))] overflow-hidden border border-line bg-paper-2">
                {WALKTHROUGH_STOPS.map((stop, idx) => {
                  const asset = ASSETS[stop.imageKey];
                  const isActive = idx === activeIndex;
                  return (
                    <div
                      key={stop.room}
                      aria-hidden={!isActive}
                      style={{
                        transitionProperty: "opacity, transform",
                        transitionDuration: `${WALKTHROUGH_TRANSITION_MS}ms`,
                        transitionTimingFunction: WALKTHROUGH_TRANSITION_EASING,
                      }}
                      className={`absolute inset-0 h-full w-full ${
                        isActive
                          ? "opacity-100 scale-100"
                          : "opacity-0 scale-[1.02] pointer-events-none"
                      }`}
                    >
                      <picture className="block h-full w-full">
                        <source srcSet={asset.desktop.src} type="image/avif" />
                        <img
                          src={asset.desktop.src.replace(/\.avif$/, ".webp")}
                          alt={isActive ? asset.alt : ""}
                          width={asset.desktop.width}
                          height={asset.desktop.height}
                          loading={idx === 0 ? "eager" : "lazy"}
                          className="h-full w-full object-cover"
                        />
                      </picture>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom progress bar with 6 labelled ticks and Skip link */}
        <div className="shrink-0 border-t border-line bg-paper px-6 py-2.5 lg:px-10 xl:px-16 xl:py-3">
          <div className="mx-auto flex max-w-content items-center justify-between gap-6 xl:gap-8">
            <div
              role="tablist"
              aria-label="Walkthrough rooms"
              className="grid min-w-0 flex-1 grid-cols-6 gap-3 xl:gap-4"
            >
              {WALKTHROUGH_STOPS.map((stop, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={stop.room}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => jumpToStop(idx)}
                    className="group flex min-w-0 flex-col items-start gap-1.5 py-1 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-laterite"
                  >
                    <span className="relative block h-[2px] w-full overflow-hidden bg-line group-hover:bg-ink-2 transition-colors duration-200">
                      <span
                        ref={(node) => {
                          tabFillRefs.current[idx] = node;
                        }}
                        className={`block h-full w-full origin-left scale-x-0 ${
                          isActive ? "bg-laterite" : "bg-ink"
                        }`}
                      />
                    </span>
                    <span
                      className={`w-full truncate text-[13px] tabular-nums transition-colors duration-150 ${
                        isActive
                          ? "font-medium text-laterite"
                          : "text-ink-2 group-hover:text-ink"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")} {stop.room}
                    </span>
                  </button>
                );
              })}
            </div>

            <TextLink href="#after-walkthrough" className="shrink-0">
              Skip walkthrough
            </TextLink>
          </div>
        </div>
      </div>

      <div
        id="after-walkthrough"
        className="absolute bottom-0 scroll-mt-[72px]"
      />
    </section>
  );
}
