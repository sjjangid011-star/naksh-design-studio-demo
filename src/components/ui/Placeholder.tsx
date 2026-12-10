import type { ReactNode } from "react";

interface PlaceholderProps {
  active?: boolean;
  label?: string;
  variant?: "light" | "dark";
  children: ReactNode;
}

export function Placeholder({
  active = true,
  label = "Placeholder",
  variant = "light",
  children,
}: PlaceholderProps) {
  if (!active || process.env.SITE_ENV === "production") {
    return <>{children}</>;
  }

  const borderClass =
    variant === "dark"
      ? "border-dashed border-line/70"
      : "border-dashed border-laterite/80";

  const tagClass =
    variant === "dark"
      ? "text-line border-line/60"
      : "text-laterite border-laterite/60";

  return (
    <span
      className={`inline-flex flex-wrap items-center gap-2 border ${borderClass} px-2 py-0.5`}
    >
      <span>{children}</span>
      <span
        className={`border px-1.5 py-0.5 text-[13px] leading-none font-medium ${tagClass}`}
      >
        {label}
      </span>
    </span>
  );
}
