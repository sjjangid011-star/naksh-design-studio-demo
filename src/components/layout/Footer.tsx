import Link from "next/link";
import { getWhatsAppUrl, siteConfig } from "@/lib/siteConfig";
import { Wordmark } from "@/components/brand/Wordmark";
import { Placeholder } from "@/components/ui/Placeholder";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-paper/15 bg-ink text-paper pt-16 pb-24 lg:pt-24 lg:pb-12">
      <div className="mx-auto max-w-content px-5 md:px-8 lg:px-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Block 1: Brand and one-line description */}
          <div className="lg:col-span-5">
            <div className="text-paper py-1">
              <Wordmark
                variant="full"
                responsiveWidths={{ mobile: 232, desktop: 296 }}
              />
            </div>
            <p className="mt-10 max-w-sm text-[16px] leading-[1.55] text-line lg:mt-14">
              {siteConfig.description}
            </p>
          </div>

          {/* Block 2: Pages */}
          <div className="lg:col-span-2">
            <h3 className="text-[18px] font-medium leading-tight text-line">Pages</h3>
            <ul className="mt-3 space-y-1">
              {siteConfig.navLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[48px] items-center text-[16px] text-paper hover:text-line underline-offset-4 hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Block 3: Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-[18px] font-medium leading-tight text-line">Contact</h3>
            <dl className="mt-4 space-y-4 text-[16px]">
              <div>
                <dt className="text-[13px] text-line">Phone</dt>
                <dd className="mt-1 tabular-nums">
                  <Placeholder
                    active={siteConfig.phone.isPlaceholder}
                    variant="dark"
                  >
                    <a
                      href={siteConfig.phone.href}
                      className="inline-flex min-h-[48px] items-center text-paper underline underline-offset-4"
                    >
                      {siteConfig.phone.display}
                    </a>
                  </Placeholder>
                </dd>
              </div>
              <div>
                <dt className="text-[13px] text-line">WhatsApp</dt>
                <dd className="mt-1 tabular-nums">
                  <Placeholder
                    active={siteConfig.whatsapp.isPlaceholder}
                    variant="dark"
                  >
                    <a
                      href={getWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[48px] items-center text-paper underline underline-offset-4"
                    >
                      {siteConfig.whatsapp.display}
                    </a>
                  </Placeholder>
                </dd>
              </div>
              <div>
                <dt className="text-[13px] text-line">Email</dt>
                <dd className="mt-1">
                  <Placeholder
                    active={siteConfig.email.isPlaceholder}
                    variant="dark"
                  >
                    <a
                      href={siteConfig.email.href}
                      className="inline-flex min-h-[48px] items-center text-paper underline underline-offset-4 break-all"
                    >
                      {siteConfig.email.value}
                    </a>
                  </Placeholder>
                </dd>
              </div>
              <div>
                <dt className="text-[13px] text-line">Studio</dt>
                <dd className="mt-1 text-paper">
                  <Placeholder
                    active={siteConfig.address.isPlaceholder}
                    variant="dark"
                  >
                    <span>
                      {siteConfig.address.line1}, {siteConfig.address.city}
                    </span>
                  </Placeholder>
                </dd>
              </div>
            </dl>
          </div>

          {/* Block 4: Hours */}
          <div className="lg:col-span-2">
            <h3 className="text-[18px] font-medium leading-tight text-line">Hours</h3>
            <div className="mt-4 space-y-4 text-[16px]">
              <div>
                <Placeholder
                  active={siteConfig.hours.isPlaceholder}
                  variant="dark"
                >
                  <p className="text-paper tabular-nums">
                    {siteConfig.hours.value}
                  </p>
                </Placeholder>
              </div>
              <div>
                <p className="text-[13px] text-line">Service area</p>
                <div className="mt-1">
                  <Placeholder
                    active={siteConfig.serviceArea.isPlaceholder}
                    variant="dark"
                  >
                    <p className="text-paper">{siteConfig.serviceArea.value}</p>
                  </Placeholder>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-paper/15 pt-6 text-[13px] text-line">
          <p>© {year} Naksh Design Studio. Visuals are concept renders.</p>
        </div>
      </div>
    </footer>
  );
}
