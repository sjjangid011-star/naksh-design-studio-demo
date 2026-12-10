"use client";

import dynamic from "next/dynamic";
import { useState, type ReactNode } from "react";
import { CONCEPT_PROJECTS } from "@/data/projects";

const ProjectViewerModal = dynamic(
  () =>
    import("@/components/ui/ProjectViewerModal").then(
      (mod) => mod.ProjectViewerModal
    ),
  { ssr: false }
);

interface ProjectsSectionClientProps {
  items: Array<{
    id: string;
    colClasses: string;
    content: ReactNode;
  }>;
}

export function ProjectsSectionClient({ items }: ProjectsSectionClientProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <>
      <div className="mx-auto mt-10 max-w-content md:px-8 lg:mt-16 lg:px-16">
        <div className="grid grid-cols-1 gap-y-12 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-20">
          {items.map((item, idx) => (
            <div key={item.id} className={item.colClasses}>
              <article>
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="group block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-laterite focus-visible:outline-offset-4"
                >
                  {item.content}
                </button>
              </article>
            </div>
          ))}
        </div>
      </div>

      {activeIndex !== null ? (
        <ProjectViewerModal
          projects={CONCEPT_PROJECTS}
          activeIndex={activeIndex}
          onClose={() => setActiveIndex(null)}
          onSelectIndex={(idx) => setActiveIndex(idx)}
        />
      ) : null}
    </>
  );
}
