"use client";

import { useState } from "react";
import { AnimatePresence, m } from "motion/react";

export interface AccordionItemData {
  id: string;
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItemData[];
}

export function Accordion({ items }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="border-b border-line">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `accordion-panel-${item.id}`;
        const buttonId = `accordion-button-${item.id}`;

        return (
          <div key={item.id} className="border-t border-line">
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className="flex w-full min-h-[56px] items-center justify-between gap-6 py-4 text-left text-[18px] font-medium text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-laterite focus-visible:outline-offset-[-2px]"
            >
              <span>{item.question}</span>
              <span
                aria-hidden="true"
                className="flex h-6 w-6 shrink-0 items-center justify-center text-ink"
              >
                <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4">
                  <line
                    x1="2"
                    y1="8"
                    x2="14"
                    y2="8"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                  <m.line
                    x1="8"
                    y1="2"
                    x2="8"
                    y2="14"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    initial={false}
                    animate={{
                      scaleY: isOpen ? 0 : 1,
                      opacity: isOpen ? 0 : 1,
                    }}
                    style={{ originX: "8px", originY: "8px" }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  />
                </svg>
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <m.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pb-5 pr-8 text-[16px] leading-[1.6] text-ink-2">
                    {item.answer}
                  </p>
                </m.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
