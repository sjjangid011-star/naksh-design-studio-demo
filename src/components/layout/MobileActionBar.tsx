"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { m } from "motion/react";
import { getWhatsAppUrl, siteConfig } from "@/lib/siteConfig";
import { WhatsAppIcon } from "@/components/ui/Button";
import { trackEvent } from "@/lib/analytics";

function MobileActionBarInner() {
  const [pastFirstScreen, setPastFirstScreen] = useState(false);
  const [keyboardOpen, setKeyboardOpen] = useState(false);
  const [formInView, setFormInView] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setPastFirstScreen(window.scrollY > window.innerHeight * 0.8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const checkViewport = () => {
      const vv = window.visualViewport;
      if (vv) {
        setKeyboardOpen(vv.height < window.innerHeight * 0.78);
      }
    };

    const onFocusIn = (e: FocusEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT")
      ) {
        setKeyboardOpen(true);
      }
    };

    const onFocusOut = () => {
      setTimeout(() => {
        const active = document.activeElement as HTMLElement | null;
        if (
          !active ||
          (active.tagName !== "INPUT" &&
            active.tagName !== "TEXTAREA" &&
            active.tagName !== "SELECT")
        ) {
          setKeyboardOpen(false);
        }
      }, 120);
    };

    window.visualViewport?.addEventListener("resize", checkViewport);
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);

    return () => {
      window.visualViewport?.removeEventListener("resize", checkViewport);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  useEffect(() => {
    const formEl = document.querySelector("[data-enquiry-form]");
    if (!formEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setFormInView(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.1 }
    );

    observer.observe(formEl);
    return () => observer.disconnect();
  }, []);

  const visible = pastFirstScreen && !keyboardOpen && !formInView;

  return (
    <m.div
      aria-hidden={!visible}
      initial={false}
      animate={{ y: visible ? 0 : "100%" }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed bottom-0 inset-x-0 z-30 bg-ink px-3 pt-1 pb-[calc(4px+env(safe-area-inset-bottom))] lg:hidden ${
        visible ? "" : "pointer-events-none"
      }`}
    >
      <div className="flex items-center gap-2">
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={visible ? 0 : -1}
          onClick={() => trackEvent("whatsapp_click", { source: "action_bar" })}
          className="flex h-12 flex-1 items-center justify-center gap-2 rounded-control bg-wa px-4 text-[16px] font-medium text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-laterite focus-visible:outline-offset-2"
        >
          <WhatsAppIcon />
          <span>WhatsApp us</span>
        </a>

        <a
          href={siteConfig.phone.href}
          aria-label="Call Naksh"
          tabIndex={visible ? 0 : -1}
          onClick={() => trackEvent("call_click", { source: "action_bar" })}
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-control bg-paper text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-laterite focus-visible:outline-offset-2"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5"
            aria-hidden="true"
          >
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
        </a>
      </div>
    </m.div>
  );
}

export function MobileActionBar() {
  const pathname = usePathname();
  return <MobileActionBarInner key={pathname} />;
}
