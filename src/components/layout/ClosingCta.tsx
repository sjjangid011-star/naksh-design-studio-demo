import { getWhatsAppUrl } from "@/lib/siteConfig";
import { Button } from "@/components/ui/Button";
import { TextLink } from "@/components/ui/TextLink";

export function ClosingCta() {
  return (
    <section
      aria-labelledby="closing-cta-heading"
      className="bg-ink text-paper py-section-sm lg:py-section-lg"
    >
      <div className="mx-auto max-w-content px-5 md:px-8 lg:px-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2
              id="closing-cta-heading"
              className="text-h2 font-medium tracking-[-0.02em] text-paper"
            >
              Tell us about your space.
            </h2>
            <p className="mt-4 max-w-xl text-body text-line">
              Share your floor plan, city, and timeline. We respond with practical next steps for 2D drawings, 3D visuals, or full execution.
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6 lg:col-span-5 lg:justify-end">
            <Button
              href={getWhatsAppUrl()}
              variant="whatsapp"
              external
              className="w-full sm:w-auto"
            >
              WhatsApp us
            </Button>
            <TextLink href="/contact#enquiry-form" variant="light">
              Send an enquiry
            </TextLink>
          </div>
        </div>
      </div>
    </section>
  );
}
