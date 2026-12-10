import { ASSETS } from "@/data/assets";
import { ArtDirectedPicture } from "@/components/ui/ArtDirectedPicture";
import { Button } from "@/components/ui/Button";
import { TextLink } from "@/components/ui/TextLink";

export function HeroSection() {
  return (
    <section className="bg-paper">
      {/* Desktop: full-bleed 16:9 image at ~85svh with solid paper text block overlapping bottom-left */}
      {/* Mobile: full-bleed 4:5 image first, then copy on solid paper below */}
      <div className="relative lg:h-[85svh] lg:min-h-[620px] lg:max-h-[920px] lg:w-full">
        <div className="aspect-[4/5] max-h-[48svh] w-full overflow-hidden bg-paper-2 sm:max-h-[54svh] md:aspect-[16/10] md:max-h-[60svh] lg:aspect-auto lg:h-full lg:max-h-none">
          <ArtDirectedPicture
            asset={ASSETS.heroLiving}
            sizes="100vw"
            desktopMediaQuery="(min-width: 768px)"
            priority
          />
        </div>

        <div className="px-5 pt-5 pb-12 md:px-8 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-0 lg:px-0 lg:pb-0 lg:pt-0">
          <div className="mx-auto max-w-content lg:px-16">
            <div className="bg-paper lg:pointer-events-auto lg:max-w-[740px] lg:pr-12 lg:pt-10 lg:pb-12">
              <h1 className="text-display font-medium text-ink">
                Interior design and construction, from drawing to handover.
              </h1>
              <p className="mt-3 max-w-xl text-body text-ink-2 lg:mt-4">
                2D plans, 3D visuals and site execution by one team.
              </p>
              <div className="mt-5 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-6 lg:mt-7">
                <Button href="/contact" className="w-full sm:w-auto">
                  Book a free consultation
                </Button>
                <TextLink href="#walkthrough">See the walkthrough</TextLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
