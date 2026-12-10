"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { WALKTHROUGH_STOPS } from "@/data/walkthrough";
import { ASSETS } from "@/data/assets";
import { getWhatsAppUrl } from "@/lib/siteConfig";
import { Button } from "@/components/ui/Button";
import { TextLink } from "@/components/ui/TextLink";
import { PlanMinimap } from "@/components/walkthrough/PlanMinimap";

interface WalkthroughMobileProps {
  reducedMotion: boolean;
}

export function WalkthroughMobile({ reducedMotion }: WalkthroughMobileProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (reducedMotion) return;

    const handleScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = el.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) return;

      const progress = Math.max(
        0,
        Math.min(1, -rect.top / totalScrollable)
      );
      const nextIdx = Math.min(
        WALKTHROUGH_STOPS.length - 1,
        Math.floor(progress * WALKTHROUGH_STOPS.length)
      );
      setActiveIndex(nextIdx);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [reducedMotion]);

  const jumpToStop = (index: number) => {
    const el = containerRef.current;
    if (!el) return;
    const elTop = el.getBoundingClientRect().top + window.scrollY;
    const totalScrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const segmentProgress = (index + 0.5) / WALKTHROUGH_STOPS.length;
    const targetY = elTop + segmentProgress * totalScrollable;
    window.scrollTo({ top: targetY, behavior: "smooth" });
    setActiveIndex(index);
  };

  // Reduced motion or no-pin fallback: clean vertical sequence of the 6 rooms
  if (reducedMotion) {
    return (
      <section
        id="walkthrough"
        aria-label="Apartment walkthrough"
        className="scroll-mt-14 border-t border-line bg-paper py-section-sm"
      >
        <div className="mx-auto max-w-content px-5 md:px-8">
          <div className="flex items-end justify-between gap-4 pb-8">
            <h2 className="text-h2 font-medium text-ink">
              Apartment walkthrough
            </h2>
            <TextLink href="#after-walkthrough">Skip walkthrough</TextLink>
          </div>
        </div>

        <div className="space-y-12">
          {WALKTHROUGH_STOPS.map((stop) => {
            const asset = ASSETS[stop.imageKey];
            return (
              <div key={stop.room} className="space-y-4">
                <div className="aspect-[4/5] w-full overflow-hidden bg-paper-2 md:aspect-[4/3]">
                  <picture className="block h-full w-full">
                    <source
                      media="(min-width: 640px)"
                      srcSet={asset.desktop.src}
                      type="image/avif"
                    />
                    <source
                      media="(min-width: 640px)"
                      srcSet={asset.desktop.src.replace(/\.avif$/, ".webp")}
                      type="image/webp"
                    />
                    <source srcSet={asset.mobile.src} type="image/avif" />
                    <img
                      src={asset.mobile.src.replace(/\.avif$/, ".webp")}
                      alt={asset.alt}
                      width={asset.mobile.width}
                      height={asset.mobile.height}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </picture>
                </div>
                <div className="px-5 md:px-8">
                  <p className="text-[13px] font-medium text-laterite tabular-nums">
                    {stop.code}
                  </p>
                  <h3 className="mt-1 text-h2 font-medium text-ink">
                    {stop.heading}
                  </h3>
                  <p className="mt-2 text-body text-ink-2">{stop.line}</p>
                  {stop.isCtaStop ? (
                    <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                      <Button href="/contact">Book a free consultation</Button>
                      <Button href={getWhatsAppUrl()} variant="whatsapp" external>
                        WhatsApp us
                      </Button>
                    </div>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
        <div id="after-walkthrough" className="scroll-mt-14 lg:scroll-mt-[72px]" />
      </section>
    );
  }

  const activeStop = WALKTHROUGH_STOPS[activeIndex] ?? WALKTHROUGH_STOPS[0];

  return (
    <section
      id="walkthrough"
      ref={containerRef}
      aria-label="Interactive apartment walkthrough"
      className="relative h-[300svh] scroll-mt-14 border-t border-line bg-paper lg:scroll-mt-[72px]"
    >
      <div className="sticky top-14 flex h-[calc(100svh-56px)] flex-col overflow-hidden bg-paper pb-[calc(60px+env(safe-area-inset-bottom))] lg:top-[72px] lg:h-[calc(100svh-72px)] lg:pb-0">
        {/* Segmented 6-stop progress bar at top of stage (44px+ tappable hits) */}
        <div
          role="tablist"
          aria-label="Walkthrough rooms"
          className="grid shrink-0 grid-cols-6 gap-1.5 border-b border-line bg-paper px-5 pt-1 pb-1"
        >
          {WALKTHROUGH_STOPS.map((stop, idx) => {
            const isActive = idx === activeIndex;
            const isPast = idx < activeIndex;
            return (
              <button
                key={stop.room}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Jump to ${stop.heading}`}
                onClick={() => jumpToStop(idx)}
                className="flex min-h-[44px] items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-laterite"
              >
                <span
                  className={`block h-[3px] w-full transition-colors duration-200 ${
                    isActive
                      ? "bg-laterite"
                      : isPast
                        ? "bg-ink"
                        : "bg-line"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Top flexible full-bleed still + 96px SVG plan minimap */}
        <div className="relative flex-1 min-h-[160px] w-full overflow-hidden bg-paper-2">
          {WALKTHROUGH_STOPS.map((stop, idx) => {
            const asset = ASSETS[stop.imageKey];
            const isActive = idx === activeIndex;
            return (
              <m.div
                key={stop.room}
                aria-hidden={!isActive}
                initial={false}
                animate={{
                  opacity: isActive ? 1 : 0,
                  scale: isActive ? 1 : 1.02,
                }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className={`absolute inset-0 h-full w-full ${
                  isActive ? "" : "pointer-events-none"
                }`}
              >
                <picture className="block h-full w-full">
                  <source
                    media="(min-width: 640px)"
                    srcSet={asset.desktop.src}
                    type="image/avif"
                  />
                  <source
                    media="(min-width: 640px)"
                    srcSet={asset.desktop.src.replace(/\.avif$/, ".webp")}
                    type="image/webp"
                  />
                  <source srcSet={asset.mobile.src} type="image/avif" />
                  <img
                    src={asset.mobile.src.replace(/\.avif$/, ".webp")}
                    alt={isActive ? asset.alt : ""}
                    width={asset.mobile.width}
                    height={asset.mobile.height}
                    loading={idx === 0 ? "eager" : "lazy"}
                    className="h-full w-full object-cover"
                  />
                </picture>
              </m.div>
            );
          })}

          <PlanMinimap
            activeIndex={activeIndex}
            className="absolute right-3 bottom-3 z-10"
          />
        </div>

        {/* Bottom text panel on solid paper, positioned cleanly above fixed MobileActionBar */}
        <div className="shrink-0 flex flex-col justify-between border-t border-line bg-paper px-5 py-3 sm:py-4 md:px-8 md:py-5">
          <AnimatePresence mode="wait" initial={false}>
            <m.div
              key={activeStop.room}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-medium text-laterite tabular-nums">
                  {activeStop.code}
                </span>
                <span className="text-[13px] text-ink-2">{activeStop.room}</span>
              </div>
              <h2 className="mt-1 text-h2 font-medium text-ink">
                {activeStop.heading}
              </h2>
              <p className="mt-1 text-body text-ink-2 line-clamp-2">
                {activeStop.line}
              </p>
            </m.div>
          </AnimatePresence>

          <div className="pt-2.5 sm:pt-3">
            {activeStop.isCtaStop ? (
              <div className="flex flex-col gap-2 sm:flex-row">
                <Button href="/contact" className="w-full sm:flex-1">
                  Book a free consultation
                </Button>
                <Button
                  href={getWhatsAppUrl()}
                  variant="whatsapp"
                  external
                  className="w-full sm:flex-1"
                >
                  WhatsApp us
                </Button>
              </div>
            ) : (
              <TextLink href="#after-walkthrough">Skip walkthrough</TextLink>
            )}
          </div>
        </div>
      </div>

      <div
        id="after-walkthrough"
        className="absolute bottom-0 scroll-mt-14 lg:scroll-mt-[72px]"
      />
    </section>
  );
}
