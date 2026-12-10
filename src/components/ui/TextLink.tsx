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
        className="inline-block transition-transform duration-150 md:group-hover:translate-x-1"
      >
        →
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
