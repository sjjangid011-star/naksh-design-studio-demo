"use client";

import { useState, useRef } from "react";
import { MoveHorizontal } from "lucide-react";
import { ASSETS } from "@/data/assets";

export function PlanToViewFigure() {
  const [percent, setPercent] = useState(50);
  const trackRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setPercent(Math.max(4, Math.min(96, Math.round(raw))));
  };

  return (
    <section
      aria-labelledby="plan-to-view-heading"
      className="border-t border-line bg-paper-2 py-section-sm lg:py-section-lg"
    >
      <div className="mx-auto max-w-content px-5 md:px-8 lg:px-16">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2
              id="plan-to-view-heading"
              className="text-h2 font-medium text-ink"
            >
              From 2D drawing to 3D space
            </h2>
          </div>
          <p className="text-body text-ink-2 lg:col-span-5">
            Every dimension on the working plan translates directly into the finished 3D room model before site work starts.
          </p>
        </div>

        {/* Mobile: two stacked 4:3 images */}
        <div className="mt-8 space-y-6 lg:hidden">
          <figure>
            <div className="aspect-[4/3] w-full overflow-hidden border border-line bg-paper">
              <picture className="block h-full w-full">
                <source srcSet={ASSETS.service2d.src} type="image/avif" />
                <img
                  src={ASSETS.service2d.src.replace(/\.avif$/, ".webp")}
                  alt={ASSETS.service2d.alt}
                  width={ASSETS.service2d.width}
                  height={ASSETS.service2d.height}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </picture>
            </div>
            <figcaption className="mt-2 text-caption text-ink-2">
              01 · 2D dimensioned floor plan
            </figcaption>
          </figure>
          <figure>
            <div className="aspect-[4/3] w-full overflow-hidden border border-line bg-paper">
              <picture className="block h-full w-full">
                <source srcSet={ASSETS.service3d.src} type="image/avif" />
                <img
                  src={ASSETS.service3d.src.replace(/\.avif$/, ".webp")}
                  alt={ASSETS.service3d.alt}
                  width={ASSETS.service3d.width}
                  height={ASSETS.service3d.height}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </picture>
            </div>
            <figcaption className="mt-2 text-caption text-ink-2">
              02 · 3D interior view of the same layout
            </figcaption>
          </figure>
        </div>

        {/* Desktop: CSS clip-path drag comparison slider */}
        <div className="mt-10 hidden lg:block">
          <div className="mx-auto w-full max-w-[min(100%,calc((100svh-240px)*4/3))] min-w-[480px]">
            <div
              ref={trackRef}
              onPointerDown={(e) => {
                draggingRef.current = true;
                (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
                updateFromClientX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (draggingRef.current) {
                  updateFromClientX(e.clientX);
                }
              }}
              onPointerUp={() => {
                draggingRef.current = false;
              }}
              className="relative aspect-[4/3] w-full select-none overflow-hidden border border-line bg-paper cursor-ew-resize"
            >
            {/* Base layer: 3D view */}
            <picture className="absolute inset-0 block h-full w-full">
              <source srcSet={ASSETS.service3d.src} type="image/avif" />
              <img
                src={ASSETS.service3d.src.replace(/\.avif$/, ".webp")}
                alt={ASSETS.service3d.alt}
                width={ASSETS.service3d.width}
                height={ASSETS.service3d.height}
                loading="lazy"
                draggable={false}
                className="h-full w-full object-cover"
              />
            </picture>

            {/* Top clipped layer: 2D plan */}
            <div
              className="absolute inset-0"
              style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
            >
              <picture className="block h-full w-full">
                <source srcSet={ASSETS.service2d.src} type="image/avif" />
                <img
                  src={ASSETS.service2d.src.replace(/\.avif$/, ".webp")}
                  alt={ASSETS.service2d.alt}
                  width={ASSETS.service2d.width}
                  height={ASSETS.service2d.height}
                  loading="lazy"
                  draggable={false}
                  className="h-full w-full object-cover"
                />
              </picture>
            </div>

            {/* Vertical divider line & handle */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 w-[1px] bg-ink"
              style={{ left: `${percent}%` }}
            >
              <div className="absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-control border border-ink bg-paper text-ink">
                <MoveHorizontal className="h-4 w-4" />
              </div>
            </div>

            {/* Corner solid labels (no gradients) */}
            <span className="pointer-events-none absolute left-4 top-4 bg-paper px-3 py-1.5 text-[13px] font-medium text-ink border border-line">
              2D floor plan
            </span>
            <span className="pointer-events-none absolute right-4 top-4 bg-paper px-3 py-1.5 text-[13px] font-medium text-ink border border-line">
              3D interior view
            </span>
          </div>

          <div className="mt-4 flex items-center justify-between gap-6">
            <label
              htmlFor="plan-comparison-range"
              className="text-caption text-ink-2"
            >
              Drag across the frame or use the slider to compare 2D layout and 3D view ({percent}%).
            </label>
            <input
              id="plan-comparison-range"
              type="range"
              min={4}
              max={96}
              value={percent}
              onChange={(e) => setPercent(Number(e.target.value))}
              className="w-56 accent-laterite"
            />
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
