"use client";

import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { trackEvent } from "@/lib/analytics";

export function WhatsAppIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12.04 2C6.51 2 2.02 6.49 2.02 12.02c0 1.98.58 3.91 1.67 5.56L2 22l4.56-1.63a9.98 9.98 0 0 0 5.48 1.63h.01c5.52 0 10.01-4.49 10.01-10.02C22.06 6.49 17.57 2 12.04 2Zm5.82 14.2c-.25.7-1.45 1.34-2 1.42-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5.01-4.37-5.16-4.57-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38h.59c.19 0 .45-.07.7.53.26.62.88 2.14.96 2.3.08.16.13.34.02.54-.11.2-.16.33-.31.51-.15.18-.32.4-.46.54-.15.15-.31.32-.13.63.18.31.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.49 1.53.31.15.49.13.67-.08.18-.21.78-.91.99-1.22.21-.31.42-.26.7-.15.29.11 1.82.86 2.13 1.02.31.16.52.23.6.36.08.13.08.76-.17 1.46Z"
        fill="currentColor"
      />
    </svg>
  );
}

const baseButtonClasses =
  "inline-flex items-center justify-center gap-2.5 rounded-control px-6 min-h-[52px] md:min-h-[48px] text-[16px] font-medium transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-laterite focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

const variantClasses = {
  primary: "bg-ink text-paper md:hover:bg-laterite",
  "primary-on-dark": "bg-paper text-ink md:hover:bg-paper-2",
  whatsapp: "bg-wa text-ink md:hover:brightness-95",
} as const;

type Variant = keyof typeof variantClasses;

interface ButtonAsButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  href?: undefined;
  children: ReactNode;
}

interface ButtonAsLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
  href: string;
  external?: boolean;
  trackAs?: "whatsapp_click" | "call_click";
  children: ReactNode;
}

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

export function Button(props: ButtonProps) {
  const variant = props.variant ?? "primary";
  const classes = `${baseButtonClasses} ${variantClasses[variant]} ${props.className ?? ""}`;

  if ("href" in props && props.href !== undefined) {
    const { href, external, trackAs, children, onClick, ...linkRest } = props;
    const anchorProps = { ...linkRest };
    delete (anchorProps as { variant?: Variant }).variant;
    delete (anchorProps as { className?: string }).className;

    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (trackAs) {
        trackEvent(trackAs, { href });
      } else if (variant === "whatsapp") {
        trackEvent("whatsapp_click", { href });
      }
      onClick?.(e);
    };

    if (
      external ||
      href.startsWith("http") ||
      href.startsWith("tel:") ||
      href.startsWith("mailto:")
    ) {
      return (
        <a
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          className={classes}
          onClick={handleClick}
          {...anchorProps}
        >
          {variant === "whatsapp" ? <WhatsAppIcon /> : null}
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} onClick={handleClick} {...anchorProps}>
        {variant === "whatsapp" ? <WhatsAppIcon /> : null}
        {children}
      </Link>
    );
  }

  const { children, ...btnRest } = props;
  const buttonProps = { ...btnRest };
  delete (buttonProps as { variant?: Variant }).variant;
  delete (buttonProps as { className?: string }).className;

  return (
    <button className={classes} {...buttonProps}>
      {variant === "whatsapp" ? <WhatsAppIcon /> : null}
      {children}
    </button>
  );
}
