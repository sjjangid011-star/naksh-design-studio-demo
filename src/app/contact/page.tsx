import type { Metadata } from "next";
import { Phone } from "lucide-react";
import { getWhatsAppUrl, siteConfig, withBasePath } from "@/lib/siteConfig";
import { Button } from "@/components/ui/Button";
import { Placeholder } from "@/components/ui/Placeholder";
import { ContactForm } from "@/components/forms/ContactForm";
import { StudioMap } from "@/components/sections/StudioMap";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Message Naksh Design Studio on WhatsApp, send your floor plan details through the enquiry form, or call during studio hours.",
  alternates: { canonical: withBasePath("/contact") },
  openGraph: {
    title: "Contact — Naksh Design Studio",
    description:
      "Message Naksh Design Studio on WhatsApp, send your floor plan details through the enquiry form, or call during studio hours.",
    url: withBasePath("/contact"),
  },
};

export default function ContactPage() {
  return (
    <section className="bg-paper pt-24 pb-16 lg:pt-36 lg:pb-24">
      <div className="mx-auto max-w-content px-5 md:px-8 lg:px-16">
        <h1 className="text-h1-inner font-medium text-ink max-w-3xl">
          Book a consultation.
        </h1>
        <p className="mt-4 max-w-xl text-body text-ink-2">
          Share your floor plan, city, and timeline. WhatsApp is the fastest way to reach the studio.
        </p>

        {/* Mobile quick routes first (Section 7.4: WhatsApp + Call before form on mobile) */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:hidden">
          <Button
            href={getWhatsAppUrl()}
            variant="whatsapp"
            external
            className="w-full"
          >
            WhatsApp us
          </Button>
          <Button
            href={siteConfig.phone.href}
            variant="primary"
            trackAs="call_click"
            className="w-full"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Call {siteConfig.phone.display}</span>
          </Button>
        </div>

        {/* Desktop: Form left (7 cols), Details right (5 cols) */}
        <div className="mt-10 grid grid-cols-1 gap-12 lg:mt-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h2 className="text-h3 font-medium text-ink mb-6">
              Project enquiry form
            </h2>
            <ContactForm />
          </div>

          <aside className="space-y-8 border-t border-line pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pl-12 lg:pt-0">
            <div className="hidden lg:block space-y-3">
              <h2 className="text-h3 font-medium text-ink">Direct routes</h2>
              <div className="flex flex-col gap-3 pt-1">
                <Button href={getWhatsAppUrl()} variant="whatsapp" external>
                  WhatsApp us
                </Button>
                <Button
                  href={siteConfig.phone.href}
                  variant="primary"
                  trackAs="call_click"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call {siteConfig.phone.display}</span>
                </Button>
              </div>
            </div>

            <dl className="border-b border-line">
              <div className="border-t border-line py-2">
                <dt className="text-[13px] text-ink-2">Phone</dt>
                <dd className="mt-0.5 tabular-nums">
                  <Placeholder active={siteConfig.phone.isPlaceholder}>
                    <a
                      href={siteConfig.phone.href}
                      className="inline-flex min-h-[48px] items-center text-[16px] font-medium text-ink underline underline-offset-4"
                    >
                      {siteConfig.phone.display}
                    </a>
                  </Placeholder>
                </dd>
              </div>

              <div className="border-t border-line py-2">
                <dt className="text-[13px] text-ink-2">WhatsApp</dt>
                <dd className="mt-0.5 tabular-nums">
                  <Placeholder active={siteConfig.whatsapp.isPlaceholder}>
                    <a
                      href={getWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] items-center text-[16px] font-medium text-ink underline underline-offset-4"
                    >
                      {siteConfig.whatsapp.display}
                    </a>
                  </Placeholder>
                </dd>
              </div>

              <div className="border-t border-line py-2">
                <dt className="text-[13px] text-ink-2">Email</dt>
                <dd className="mt-0.5">
                  <Placeholder active={siteConfig.email.isPlaceholder}>
                    <a
                      href={siteConfig.email.href}
                      className="inline-flex min-h-[48px] items-center text-[16px] font-medium text-ink underline underline-offset-4 break-all"
                    >
                      {siteConfig.email.value}
                    </a>
                  </Placeholder>
                </dd>
              </div>

              <div className="border-t border-line py-4">
                <dt className="text-[13px] text-ink-2">Studio hours</dt>
                <dd className="mt-1 text-[16px] text-ink tabular-nums">
                  <Placeholder active={siteConfig.hours.isPlaceholder}>
                    <span>{siteConfig.hours.value}</span>
                  </Placeholder>
                </dd>
              </div>
            </dl>

            <StudioMap />
          </aside>
        </div>
      </div>
    </section>
  );
}
