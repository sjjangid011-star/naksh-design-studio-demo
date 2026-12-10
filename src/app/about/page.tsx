import type { Metadata } from "next";
import { Wordmark } from "@/components/brand/Wordmark";
import { ClosingCta } from "@/components/layout/ClosingCta";
import { TeamSection } from "@/components/sections/TeamSection";
import { Placeholder } from "@/components/ui/Placeholder";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { ASSETS, type SingleAsset } from "@/data/assets";
import { withBasePath } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "About",
  description:
    "How Naksh Design Studio plans, visualises, and constructs residential and small commercial interiors from drawing to handover.",
  alternates: { canonical: withBasePath("/about") },
  openGraph: {
    title: "About — Naksh Design Studio",
    description:
      "How Naksh Design Studio plans, visualises, and constructs residential and small commercial interiors from drawing to handover.",
    url: withBasePath("/about"),
  },
};

const PRINCIPLES = [
  {
    number: "01",
    title: "Plan before building",
    description:
      "Complete working drawings resolve storage, wiring, and plumbing clearances before demolition or carpentry starts.",
  },
  {
    number: "02",
    title: "Show before building",
    description:
      "3D views confirm proportions, finishes, and lighting colour while adjustments remain straightforward.",
  },
  {
    number: "03",
    title: "Build with one team",
    description:
      "Drawings, site carpentry, civil modifications, and supervision stay under one studio instead of disconnected vendors.",
  },
  {
    number: "04",
    title: "Stay reachable after handover",
    description:
      "We issue as-built electrical and plumbing drawings at handover and remain available for follow-up checks.",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <section className="bg-paper pt-24 pb-12 lg:pt-36 lg:pb-16">
        <div className="mx-auto max-w-content px-5 md:px-8 lg:px-16">
          <div className="mb-12 text-ink lg:mb-16">
            <Wordmark
              variant="full"
              responsiveWidths={{ mobile: 232, desktop: 296 }}
            />
          </div>
          <h1 className="text-h1-inner font-medium text-ink max-w-3xl">
            A design and build studio.
          </h1>
          <p className="mt-4 max-w-xl text-body text-ink-2">
            Structured around working drawings, material-accurate 3D studies, and accountable site supervision.
          </p>
        </div>

        {/* Full-bleed 16:9 studio desk photo */}
        <div className="mt-10 lg:mt-14 lg:mx-auto lg:max-w-content lg:px-16">
          <div className="aspect-[16/9] w-full overflow-hidden bg-paper-2">
            {(() => {
              const studioAsset: SingleAsset = ASSETS.aboutStudio;
              return studioAsset.isPlaceholder || !studioAsset.src ? (
                <div className="flex h-full w-full flex-col items-start justify-end border border-dashed border-laterite/70 bg-paper-2 p-6">
                  <Placeholder active label="Placeholder">
                    <span className="text-[14px] text-ink-2">
                      {studioAsset.placeholderNote || studioAsset.alt}
                    </span>
                  </Placeholder>
                </div>
              ) : (
                <picture className="block h-full w-full">
                  <source srcSet={studioAsset.src} type="image/avif" />
                  <img
                    src={studioAsset.src.replace(/\.avif$/, ".webp")}
                    alt={studioAsset.alt}
                    width={studioAsset.width}
                    height={studioAsset.height}
                    loading="eager"
                    className="h-full w-full object-cover"
                  />
                </picture>
              );
            })()}
          </div>
        </div>
      </section>

      {/* Studio Story (dev placeholder per Section 7.2 & 11) */}
      <section
        aria-labelledby="about-story-heading"
        className="border-t border-line bg-paper py-section-sm lg:py-section-lg"
      >
        <div className="mx-auto max-w-content px-5 md:px-8 lg:px-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 id="about-story-heading" className="text-h2 font-medium text-ink">
                Background
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-6 max-w-2xl">
              <Placeholder active label="Placeholder">
                <div className="space-y-4 py-1 text-body text-ink">
                  <p>
                    Naksh Design Studio was started to bridge the gap between interior drawings and site execution—replacing split contractor handoffs with a single coordinated practice.
                  </p>
                  <p>
                    Insert the studio founding year, primary city, workshop setup, and leadership background here once confirmed with the client.
                  </p>
                </div>
              </Placeholder>
            </div>
          </div>
        </div>
      </section>

      {/* How we work */}
      <section
        aria-labelledby="about-principles-heading"
        className="border-t border-line bg-paper-2 py-section-sm lg:py-section-lg"
      >
        <div className="mx-auto max-w-content px-5 md:px-8 lg:px-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2
                id="about-principles-heading"
                className="text-h2 font-medium text-ink"
              >
                How we work
              </h2>
            </div>
            <div className="lg:col-span-8 border-b border-line">
              <ol>
                {PRINCIPLES.map((item, idx) => (
                  <li
                    key={item.number}
                    className="border-t border-line py-6 lg:py-8"
                  >
                    <MotionReveal delay={idx * 0.04}>
                      <div className="grid grid-cols-1 gap-2 lg:grid-cols-12 lg:gap-6">
                        <span className="text-[14px] font-medium text-laterite tabular-nums lg:col-span-2">
                          {item.number}
                        </span>
                        <div className="lg:col-span-10">
                          <h3 className="text-h3 font-medium text-ink font-semibold">
                            {item.title}
                          </h3>
                          <p className="mt-2 max-w-xl text-body text-ink-2">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </MotionReveal>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <TeamSection />

      <ClosingCta />
    </>
  );
}
