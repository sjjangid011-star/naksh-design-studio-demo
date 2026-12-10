"use client";

import { m } from "motion/react";
import { WALKTHROUGH_STOPS } from "@/data/walkthrough";

interface PlanMinimapProps {
  activeIndex: number;
  className?: string;
}

export function PlanMinimap({ activeIndex, className = "" }: PlanMinimapProps) {
  const activeStop = WALKTHROUGH_STOPS[activeIndex] ?? WALKTHROUGH_STOPS[0];
  const hl = activeStop.minimapHighlight;

  return (
    <div
      aria-hidden="true"
      className={`w-[96px] border border-line bg-paper p-2 ${className}`}
    >
      <svg viewBox="0 0 100 100" fill="none" className="block h-auto w-full">
        {/* Outer apartment boundary */}
        <rect
          x="10"
          y="12"
          width="78"
          height="76"
          stroke="#161513"
          strokeWidth="1.5"
        />
        {/* Internal architectural partition lines */}
        {/* Entrance / Kitchen divider */}
        <line x1="38" y1="12" x2="38" y2="88" stroke="#5E5B54" strokeWidth="1" />
        {/* Entrance to Kitchen split */}
        <line x1="10" y1="38" x2="38" y2="38" stroke="#5E5B54" strokeWidth="1" />
        {/* Living to Master/Pooja split */}
        <line x1="38" y1="54" x2="88" y2="54" stroke="#5E5B54" strokeWidth="1" />
        {/* Bedroom to Pooja split */}
        <line x1="64" y1="54" x2="64" y2="88" stroke="#5E5B54" strokeWidth="1" />

        {/* Active zone highlight in laterite */}
        <m.rect
          initial={false}
          animate={{
            x: hl.x,
            y: hl.y,
            width: hl.w,
            height: hl.h,
          }}
          transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
          fill="#A8472B"
          fillOpacity="0.22"
          stroke="#A8472B"
          strokeWidth="1.75"
        />
      </svg>
    </div>
  );
}
