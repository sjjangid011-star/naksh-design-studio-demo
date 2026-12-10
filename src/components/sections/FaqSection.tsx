import { HOME_FAQS } from "@/data/faq";
import { Accordion } from "@/components/ui/Accordion";

export function FaqSection() {
  return (
    <section
      aria-labelledby="home-faq-heading"
      className="border-t border-line bg-paper py-section-sm lg:py-section-lg"
    >
      <div className="mx-auto max-w-content px-5 md:px-8 lg:px-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="home-faq-heading" className="text-h2 font-medium text-ink">
              Questions before starting
            </h2>
          </div>

          <div className="lg:col-span-8">
            <Accordion items={HOME_FAQS} />
          </div>
        </div>
      </div>
    </section>
  );
}
