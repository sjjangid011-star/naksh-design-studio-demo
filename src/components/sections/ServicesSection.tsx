import { SERVICES } from "@/data/services";
import { TextLink } from "@/components/ui/TextLink";
import { MotionReveal } from "@/components/ui/MotionReveal";

export function ServicesSection() {
  return (
    <section
      aria-labelledby="home-services-heading"
      className="border-t border-line bg-paper py-section-sm lg:py-section-lg"
    >
      <div className="mx-auto max-w-content px-5 md:px-8 lg:px-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="home-services-heading" className="text-h2 font-medium text-ink">
              What we do
            </h2>
          </div>

          <div className="lg:col-span-8 border-b border-line">
            {SERVICES.map((service, idx) => (
              <MotionReveal key={service.id} delay={idx * 0.05}>
                <div className="grid grid-cols-1 gap-3 border-t border-line py-7 lg:grid-cols-12 lg:gap-6 lg:py-9">
                  <div className="text-[14px] font-medium text-ink-2 tabular-nums lg:col-span-2">
                    {service.number}
                  </div>
                  <div className="lg:col-span-10">
                    <h3 className="text-h3 font-medium text-ink">
                      {service.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-body text-ink-2">
                      {service.shortDescription}
                    </p>
                    <details className="mt-3 lg:hidden">
                      <summary className="cursor-pointer list-none inline-flex min-h-[48px] items-center text-[15px] font-medium text-ink underline underline-offset-4">
                        Scope &amp; timeline +
                      </summary>
                      <dl className="mt-3 space-y-2 border-l border-line pl-4 text-[14px] text-ink-2">
                        {service.specs.slice(0, 2).map((spec) => (
                          <div key={spec.label}>
                            <dt className="font-medium text-ink">{spec.label}</dt>
                            <dd className="mt-0.5 tabular-nums">{spec.value}</dd>
                          </div>
                        ))}
                      </dl>
                    </details>
                    <div className="mt-3">
                      <TextLink href={`/services#${service.id}`}>
                        Explore {service.title.toLowerCase()}
                      </TextLink>
                    </div>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
