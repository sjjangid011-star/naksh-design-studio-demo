"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "motion/react";
import { getWhatsAppUrl, siteConfig } from "@/lib/siteConfig";
import { Button } from "@/components/ui/Button";
import { trackEvent } from "@/lib/analytics";

interface HeaderProps {
  shortWordmark: ReactNode;
  fullWordmark: ReactNode;
  emailPlaceholderActive: boolean;
}

export function Header({
  shortWordmark,
  fullWordmark,
  emailPlaceholderActive,
}: HeaderProps) {
  const pathname = usePathname();
  const normalizedPath =
    pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
  const isHome = normalizedPath === "/";

  const [scrolled, setScrolled] = useState(false);
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const menuOpen = openForPath === pathname;

  const setMenuOpen = (open: boolean) => {
    setOpenForPath(open ? pathname : null);
  };

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const updateScroll = () => {
      setScrolled(window.scrollY >= 80);
    };
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  // Body scroll lock, Escape close, and focus trap inside mobile menu sheet
  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = "";
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        menuButtonRef.current?.focus();
      }
      return;
    }

    wasOpenRef.current = true;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenForPath(null);
        return;
      }

      if (e.key === "Tab" && sheetRef.current) {
        const focusables = sheetRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const overHero = isHome && !scrolled;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
          overHero
            ? "bg-ink/0 text-paper border-b border-transparent"
            : "bg-paper text-ink border-b border-line"
        }`}
      >
        <div className="mx-auto flex h-14 max-w-content items-center justify-between px-5 md:px-8 lg:h-[72px] lg:px-16">
          <Link
            href="/"
            aria-label="Naksh Design Studio, home"
            className={`inline-flex min-h-[48px] items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-laterite focus-visible:outline-offset-2 ${
              overHero ? "bg-ink text-paper px-4 py-2 lg:px-5 lg:py-2.5" : "text-ink"
            }`}
          >
            {shortWordmark}
          </Link>

          {/* Mobile Menu text trigger */}
          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-sheet"
            onClick={() => setMenuOpen(true)}
            className={`inline-flex min-h-[48px] min-w-[48px] items-center justify-center px-3 text-[16px] font-medium lg:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-laterite focus-visible:outline-offset-2 ${
              overHero ? "bg-ink text-paper" : "text-ink"
            }`}
          >
            Menu
          </button>

          {/* Desktop navigation */}
          <nav
            aria-label="Primary navigation"
            className={`hidden lg:flex items-center gap-2 ${
              overHero ? "bg-ink text-paper px-3 py-1" : "text-ink"
            }`}
          >
            {siteConfig.navLinks.map((item) => {
              const active = normalizedPath === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex min-h-[48px] items-center px-4 text-[16px] font-medium transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-laterite focus-visible:outline-offset-2 ${
                    active
                      ? overHero
                        ? "underline underline-offset-4 decoration-2 text-paper"
                        : "underline underline-offset-4 decoration-2 text-laterite"
                      : overHero
                        ? "text-paper hover:text-line"
                        : "text-ink hover:text-laterite"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Mobile full-height menu sheet */}
      <AnimatePresence>
        {menuOpen ? (
          <m.div
            id="mobile-navigation-sheet"
            ref={sheetRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-paper px-5 pb-6 pt-3 text-ink shadow-2xl sm:pb-8 sm:pt-4 lg:hidden"
          >
            <div>
              <div className="flex items-start justify-between border-b border-line pb-3 sm:pb-5">
                <Link
                  href="/"
                  aria-label="Naksh Design Studio, home"
                  onClick={() => setMenuOpen(false)}
                  className="inline-block py-1.5 text-ink sm:py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-laterite focus-visible:outline-offset-2"
                >
                  {fullWordmark}
                </Link>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center px-3 text-[16px] font-medium text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-laterite focus-visible:outline-offset-2"
                >
                  Close
                </button>
              </div>

              <nav aria-label="Mobile navigation" className="mt-1 sm:mt-2">
                <ul>
                  {siteConfig.navLinks.map((item, idx) => {
                    const active = normalizedPath === item.href;
                    return (
                      <m.li
                        key={item.href}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.24,
                          delay: 0.03 + idx * 0.035,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="border-b border-line"
                      >
                        <Link
                          href={item.href}
                          aria-current={active ? "page" : undefined}
                          onClick={() => setMenuOpen(false)}
                          className={`flex min-h-[52px] items-center justify-between py-2 text-[26px] font-medium leading-[1.15] tracking-[-0.02em] sm:min-h-[64px] sm:py-3 sm:text-[32px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-laterite focus-visible:outline-offset-[-2px] ${
                            active ? "text-laterite" : "text-ink"
                          }`}
                        >
                          <span>{item.label}</span>
                          {active ? (
                            <span className="text-[13px] font-medium text-laterite">
                              Current
                            </span>
                          ) : null}
                        </Link>
                      </m.li>
                    );
                  })}
                </ul>
              </nav>
            </div>

            <div className="mt-4 space-y-2.5 border-t border-line pt-4 sm:mt-8 sm:space-y-3 sm:pt-6">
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
                onClick={() => trackEvent("call_click", { source: "mobile_menu" })}
                className="w-full"
              >
                <span>Call {siteConfig.phone.display}</span>
              </Button>
              <div className="flex flex-wrap items-center gap-2 pt-1 text-[14px] text-ink-2">
                <a
                  href={siteConfig.email.href}
                  className="inline-flex min-h-[48px] items-center underline underline-offset-4 text-ink break-all"
                >
                  {siteConfig.email.value}
                </a>
                {emailPlaceholderActive && process.env.SITE_ENV !== "production" ? (
                  <span className="inline-block border border-dashed border-laterite px-1.5 py-0.5 text-[13px] text-laterite">
                    Placeholder
                  </span>
                ) : null}
              </div>
            </div>
          </m.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
