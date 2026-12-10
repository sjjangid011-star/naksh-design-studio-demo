import { CONCEPT_PROJECTS, formatProjectSpecLine } from "@/data/projects";
import { ASSETS } from "@/data/assets";
import { ArtDirectedPicture } from "@/components/ui/ArtDirectedPicture";
import { MotionReveal, ImageReveal } from "@/components/ui/MotionReveal";
import { ProjectsSectionClient } from "@/components/sections/ProjectsSectionClient";

export function ProjectsSection() {
  const items = CONCEPT_PROJECTS.map((project, idx) => {
    const isLarge = idx % 2 === 0;
    const colClasses = isLarge ? "lg:col-span-7" : "lg:col-span-5 lg:mt-20";
    const asset = ASSETS[project.imageKey];

    return {
      id: project.id,
      colClasses,
      content: (
        <MotionReveal delay={idx * 0.05}>
          <ImageReveal>
            <div className="aspect-[4/5] w-full overflow-hidden bg-paper-2 md:aspect-[3/2]">
              <ArtDirectedPicture
                asset={asset}
                desktopMediaQuery="(min-width: 768px)"
                sizes={
                  isLarge
                    ? "(max-width: 767px) 100vw, (max-width: 1023px) 92vw, 56vw"
                    : "(max-width: 767px) 100vw, (max-width: 1023px) 92vw, 40vw"
                }
                imgClassName="h-full w-full object-cover transition-transform duration-500 ease-out md:group-hover:scale-[1.015] motion-reduce:transition-none"
              />
            </div>
          </ImageReveal>

          <div className="mt-4 px-5 md:px-0">
            <h3 className="text-h3 font-medium text-ink md:group-hover:text-laterite transition-colors duration-150">
              {project.title}
            </h3>
            <p className="mt-1 text-caption text-ink-2 tabular-nums">
              {formatProjectSpecLine(project)}
            </p>
          </div>
        </MotionReveal>
      ),
    };
  });

  return (
    <section
      aria-labelledby="selected-projects-heading"
      className="border-t border-line bg-paper py-section-sm lg:py-section-lg"
    >
      <div className="mx-auto max-w-content px-5 md:px-8 lg:px-16">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <h2
            id="selected-projects-heading"
            className="text-h2 font-medium text-ink"
          >
            Selected project concepts
          </h2>
          <p className="text-caption text-ink-2">
            Concept visualisations across Indian home typologies. Tap any study to inspect specs.
          </p>
        </div>
      </div>

      <ProjectsSectionClient items={items} />
    </section>
  );
}
