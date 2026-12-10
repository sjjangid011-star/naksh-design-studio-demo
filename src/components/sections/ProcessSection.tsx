import { PROCESS_STEPS } from "@/data/services";
import { MotionReveal } from "@/components/ui/MotionReveal";

export function ProcessSection() {
  return (
    <section
      aria-labelledby="home-process-heading"
      className="border-t border-line bg-paper-2 py-section-sm lg:py-section-lg"
    >
      <div className="mx-auto max-w-content px-5 md:px-8 lg:px-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="home-process-heading" className="text-h2 font-medium text-ink">
              How a project moves
            </h2>
            <p className="mt-3 max-w-sm text-body text-ink-2">
              Five clear stages from first measurement to site handover.
            </p>
          </div>

          <div className="lg:col-span-8">
            <ol className="border-l border-line pl-5 space-y-8 lg:space-y-10 lg:pl-8">
              {PROCESS_STEPS.map((step, idx) => (
                <li key={step.number}>
                  <MotionReveal delay={idx * 0.04}>
                    <div className="grid grid-cols-1 gap-2 lg:grid-cols-12 lg:gap-6">
                      <span className="text-[14px] font-medium text-laterite tabular-nums lg:col-span-2">
                        {step.number}
                      </span>
                      <div className="lg:col-span-10">
                        <h3 className="text-h3 font-medium text-ink">
                          {step.title}
                        </h3>
                        <p className="mt-1.5 max-w-xl text-body text-ink-2">
                          {step.description}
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
  );
}
