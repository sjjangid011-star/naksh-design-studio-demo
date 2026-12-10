"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, m } from "motion/react";
import { X, ArrowLeft, ArrowRight } from "lucide-react";
import type { ConceptProject } from "@/data/projects";
import { ASSETS } from "@/data/assets";
import { SpecList } from "@/components/ui/SpecList";
import { ArtDirectedPicture } from "@/components/ui/ArtDirectedPicture";

interface ProjectViewerModalProps {
  projects: ConceptProject[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function ProjectViewerModal({
  projects,
  activeIndex,
  onClose,
  onSelectIndex,
}: ProjectViewerModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const isOpen = activeIndex !== null && projects[activeIndex] !== undefined;
  const project = isOpen ? projects[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight" && activeIndex !== null) {
        onSelectIndex((activeIndex + 1) % projects.length);
      } else if (e.key === "ArrowLeft" && activeIndex !== null) {
        onSelectIndex((activeIndex - 1 + projects.length) % projects.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [isOpen, activeIndex, projects.length, onClose, onSelectIndex]);

  if (!isOpen || !project || activeIndex === null) {
    return null;
  }

  const asset = ASSETS[project.imageKey];

  return (
    <m.div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} concept viewer`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 overflow-y-auto bg-paper text-ink"
    >
      <div className="mx-auto max-w-content px-5 pb-12 pt-4 md:px-8 lg:px-16 lg:py-10">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
          <p className="text-[14px] text-ink-2 tabular-nums">
            Concept {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(projects.length).padStart(2, "0")} · Concept visualisation
          </p>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              aria-label="Previous project"
              onClick={() =>
                onSelectIndex(
                  (activeIndex - 1 + projects.length) % projects.length
                )
              }
              className="inline-flex h-12 w-12 items-center justify-center rounded-control border border-line text-ink hover:border-ink"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next project"
              onClick={() => onSelectIndex((activeIndex + 1) % projects.length)}
              className="inline-flex h-12 w-12 items-center justify-center rounded-control border border-line text-ink hover:border-ink"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              className="inline-flex h-12 items-center gap-2 rounded-control border border-ink bg-ink px-4 text-[15px] font-medium text-paper hover:bg-laterite hover:border-laterite"
            >
              <X className="h-4 w-4" aria-hidden="true" />
              <span>Close</span>
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={project.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 grid grid-cols-1 gap-8 lg:mt-8 lg:grid-cols-12 lg:gap-12"
          >
            <div className="lg:col-span-7">
              <div className="aspect-[4/5] max-h-[54svh] w-full overflow-hidden bg-paper-2 md:aspect-[3/2] lg:max-h-[68vh]">
                <ArtDirectedPicture
                  asset={asset}
                  desktopMediaQuery="(min-width: 768px)"
                  sizes="(max-width: 767px) 100vw, (max-width: 1023px) 92vw, 58vw"
                  priority
                />
              </div>
              <p className="mt-3 text-[13px] text-ink-2">
                Concept visualisation — interior proportions, materials, and lighting study.
              </p>
            </div>

            <div className="lg:col-span-5">
              <h2 className="text-h2 font-medium text-ink">{project.title}</h2>
              <p className="mt-4 text-body text-ink-2">{project.summary}</p>
              <SpecList items={project.specs} className="mt-8" />
            </div>
          </m.div>
        </AnimatePresence>
      </div>
    </m.div>
  );
}
