import type { Metadata } from "next";
import {
  ENGAGEMENT_MODELS,
  SERVICES,
  SPACE_CATEGORIES,
} from "@/data/services";
import { ASSETS, type SingleAsset } from "@/data/assets";
import { withBasePath } from "@/lib/siteConfig";
import { SpecList } from "@/components/ui/SpecList";
import { TextLink } from "@/components/ui/TextLink";
import { PlanToViewFigure } from "@/components/sections/PlanToViewFigure";
import { ClosingCta } from "@/components/layout/ClosingCta";
import { MotionReveal } from "@/components/ui/MotionReveal";

export const metadata: Metadata = {
  title: "Services",
  description:
    "2D working drawings, photorealistic 3D visuals, and turnkey interior construction for Indian homes and small commercial spaces.",
  alternates: { canonical: withBasePath("/services") },
  openGraph: {
    title: "Services — Naksh Design Studio",
    description:
      "2D working drawings, photorealistic 3D visuals, and turnkey interior construction for Indian homes and small commercial spaces.",
    url: withBasePath("/services"),
  },
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-paper pt-24 pb-12 lg:pt-36 lg:pb-16">
        <div className="mx-auto max-w-content px-5 md:px-8 lg:px-16">
          <h1 className="text-h1-inner font-medium text-ink max-w-3xl">
            2D design, 3D design and construction.
          </h1>
          <p className="mt-4 max-w-xl text-body text-ink-2">
            Commission each phase on its own or hand over the entire space from measurement to final clean-up.
          </p>
        </div>
      </section>

      {/* Three service sections */}
      <div>
        {SERVICES.map((service, idx) => {
          const asset: SingleAsset = ASSETS[service.imageKey];
          const imageFirstOnDesktop = idx % 2 === 0;

          return (
            <section
              key={service.id}
              id={service.id}
              aria-labelledby={`service-heading-${service.id}`}
              className="scroll-mt-16 border-t border-line bg-paper py-section-sm lg:scroll-mt-20 lg:py-section-lg"
            >
              <div className="mx-auto max-w-content lg:px-16">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
                  {/* Image: mobile always full-bleed first; desktop alternates sides */}
                  <div
                    className={`lg:col-span-6 ${
                      imageFirstOnDesktop ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-paper-2">
                      {asset.isPlaceholder || !asset.src ? (
                        <div className="flex h-full w-full flex-col items-start justify-end border border-dashed border-laterite/70 bg-paper-2 p-5">
                          <span className="border border-dashed border-laterite/80 px-2 py-1 text-[14px] text-ink-2">
                            {asset.placeholderNote || asset.alt}{" "}
                            <span className="ml-1 border border-laterite/60 px-1.5 py-0.5 text-[13px] font-medium text-laterite">
                              Placeholder
                            </span>
                          </span>
                        </div>
                      ) : (
                        <picture className="block h-full w-full">
                          <source srcSet={asset.src} type="image/avif" />
                          <img
                            src={asset.src.replace(/\.avif$/, ".webp")}
                            alt={asset.alt}
                            width={asset.width}
                            height={asset.height}
                            loading={idx === 0 ? "eager" : "lazy"}
                            className="h-full w-full object-cover"
                          />
                        </picture>
                      )}
                    </div>
                  </div>

                  {/* Copy + SpecList */}
                  <div
                    className={`px-5 md:px-8 lg:px-0 lg:col-span-6 ${
                      imageFirstOnDesktop ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <MotionReveal>
                      <p className="text-[14px] font-medium text-laterite tabular-nums">
                        {service.number}
                      </p>
                      <h2
                        id={`service-heading-${service.id}`}
                        className="mt-2 text-h2 font-medium text-ink"
                      >
                        {service.title}
                      </h2>
                      <p className="mt-4 text-body text-ink-2">
                        {service.longDescription}
                      </p>
                      <SpecList items={service.specs} className="mt-8" />
                    </MotionReveal>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <PlanToViewFigure />

      {/* Spaces and specialities */}
      <section
        aria-labelledby="spaces-heading"
        className="border-t border-line bg-paper py-section-sm lg:py-section-lg"
      >
        <div className="mx-auto max-w-content px-5 md:px-8 lg:px-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 id="spaces-heading" className="text-h2 font-medium text-ink">
                Spaces and scope
              </h2>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div className="border-t border-line pt-5">
                <h3 className="text-h3 font-medium text-ink">Homes</h3>
                <ul className="mt-4 space-y-2 text-body text-ink-2">
                  {SPACE_CATEGORIES.homes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-line pt-5">
                <h3 className="text-h3 font-medium text-ink">Commercial</h3>
                <ul className="mt-4 space-y-2 text-body text-ink-2">
                  {SPACE_CATEGORIES.commercial.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-line pt-5 sm:col-span-2">
                <h3 className="text-h3 font-medium text-ink">
                  Built-in specialities
                </h3>
                <p className="mt-3 text-body text-ink-2">
                  {SPACE_CATEGORIES.specialities.join(" · ")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ways to engage */}
      <section
        aria-labelledby="engage-heading"
        className="border-t border-line bg-paper-2 py-section-sm lg:py-section-lg"
      >
        <div className="mx-auto max-w-content px-5 md:px-8 lg:px-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 id="engage-heading" className="text-h2 font-medium text-ink">
                Ways to engage
              </h2>
              <p className="mt-3 text-body text-ink-2">
                Scope is finalised after reviewing your floor plan and site requirements.
              </p>
            </div>

            <div className="lg:col-span-8 border-b border-line">
              {ENGAGEMENT_MODELS.map((model) => {
                const serviceParam =
                  model.title === "Design only"
                    ? "2D"
                    : model.title === "Design + 3D"
                      ? "3D"
                      : "Construction";
                return (
                  <div
                    key={model.title}
                    className="grid grid-cols-1 gap-4 border-t border-line py-6 lg:grid-cols-12 lg:items-center lg:gap-6"
                  >
                    <div className="lg:col-span-4">
                      <h3 className="text-h3 font-medium text-ink">
                        {model.title}
                      </h3>
                    </div>
                    <div className="lg:col-span-5">
                      <p className="text-body text-ink-2">
                        {model.description}
                      </p>
                    </div>
                    <div className="lg:col-span-3 lg:text-right">
                      <TextLink href={`/contact?service=${serviceParam}#enquiry-form`}>
                        Get a quote
                      </TextLink>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <ClosingCta />
    </>
  );
}
