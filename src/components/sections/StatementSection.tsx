import { TextLink } from "@/components/ui/TextLink";
import { MotionReveal } from "@/components/ui/MotionReveal";

export function StatementSection() {
  return (
    <section className="border-t border-line bg-paper py-section-sm lg:py-section-lg">
      <div className="mx-auto max-w-content px-5 md:px-8 lg:px-16">
        <MotionReveal>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-9">
              <p className="text-statement font-normal text-ink">
                Naksh Design Studio plans, renders, and builds residential and compact commercial interiors under a single roof—starting with working drawings before any material is bought.
              </p>
              <div className="mt-6">
                <TextLink href="/about">About the studio</TextLink>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
