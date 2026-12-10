import Link from "next/link";
import type { ReactNode } from "react";

interface TextLinkProps {
  href: string;
  children: ReactNode;
  variant?: "dark" | "light";
  className?: string;
  onClick?: () => void;
}

export function TextLink({
  href,
  children,
  variant = "dark",
  className = "",
  onClick,
}: TextLinkProps) {
  const colorClass =
    variant === "light" ? "text-paper decoration-paper" : "text-ink decoration-ink";

  const sharedClasses = `group inline-flex items-center gap-2 min-h-[48px] text-[16px] font-medium underline underline-offset-4 decoration-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-laterite focus-visible:outline-offset-2 ${colorClass} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      <span
        aria-hidden="true"
        className="inline-flex items-center transition-transform duration-150 md:group-hover:translate-x-1"
      >
        <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4">
          <path
            d="M3 8h10m0 0L9.5 4.5M13 8l-3.5 3.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </>
  );

  if (href.startsWith("#") || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:")) {
    return (
      <a
        href={href}
        onClick={onClick}
        className={sharedClasses}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} onClick={onClick} className={sharedClasses}>
      {content}
    </Link>
  );
}
