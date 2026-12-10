import fs from "node:fs";
import path from "node:path";
import { Placeholder } from "@/components/ui/Placeholder";

interface WordmarkProps {
  variant?: "full" | "short";
  width?: number;
  responsiveWidths?: {
    mobile: number;
    desktop: number;
  };
  className?: string;
}

interface ParsedSvg {
  viewBox: string;
  aspectRatio: number;
  paths: string[];
}

function readBrandSvg(filename: string): ParsedSvg | null {
  try {
    const filePath = path.join(process.cwd(), "public", "brand", filename);
    if (!fs.existsSync(filePath)) return null;
    const raw = fs.readFileSync(filePath, "utf8");
    const vbMatch = raw.match(/viewBox="([^"]+)"/);
    const viewBox = vbMatch ? vbMatch[1] : "0 0 1800 426";
    const parts = viewBox.split(/\s+/).map(Number);
    const vbW = parts[2] || 1800;
    const vbH = parts[3] || 426;
    const paths = [...raw.matchAll(/<path[^>]*d="([^"]+)"/g)].map((m) => m[1]);
    if (paths.length === 0) return null;
    return {
      viewBox,
      aspectRatio: vbH / vbW,
      paths,
    };
  } catch {
    return null;
  }
}

export function Wordmark({
  variant = "short",
  width,
  responsiveWidths,
  className = "",
}: WordmarkProps) {
  const filename =
    variant === "full" ? "naksh-wordmark.svg" : "naksh-wordmark-short.svg";
  const svgData = readBrandSvg(filename);

  if (!svgData) {
    return (
      <span
        role="img"
        aria-label="Naksh Design Studio"
        className={`inline-flex items-center gap-2 font-medium tracking-tight ${className}`}
      >
        <span>NAKSH</span>
        <Placeholder active label="Placeholder">
          <span className="text-[13px]">Missing {filename}</span>
        </Placeholder>
      </span>
    );
  }

  const resolvedWidth = width ?? (variant === "full" ? 220 : 108);

  if (responsiveWidths) {
    const mobileH = Math.round(responsiveWidths.mobile * svgData.aspectRatio * 10) / 10;
    const desktopH = Math.round(responsiveWidths.desktop * svgData.aspectRatio * 10) / 10;
    return (
      <span
        role="img"
        aria-label="Naksh Design Studio"
        className={`inline-block shrink-0 ${className}`}
        style={
          {
            "--wm-w": `${responsiveWidths.mobile}px`,
            "--wm-h": `${mobileH}px`,
            "--wm-w-lg": `${responsiveWidths.desktop}px`,
            "--wm-h-lg": `${desktopH}px`,
          } as React.CSSProperties
        }
      >
        <svg
          viewBox={svgData.viewBox}
          fill="none"
          overflow="visible"
          shapeRendering="geometricPrecision"
          aria-hidden="true"
          className="block h-[var(--wm-h)] w-[var(--wm-w)] overflow-visible lg:h-[var(--wm-h-lg)] lg:w-[var(--wm-w-lg)]"
        >
          {svgData.paths.map((d, i) => (
            <path key={i} d={d} fill="currentColor" fillRule="evenodd" />
          ))}
        </svg>
      </span>
    );
  }

  const computedHeight = Math.round(resolvedWidth * svgData.aspectRatio * 10) / 10;

  return (
    <span
      role="img"
      aria-label="Naksh Design Studio"
      className={`inline-block shrink-0 ${className}`}
    >
      <svg
        viewBox={svgData.viewBox}
        width={resolvedWidth}
        height={computedHeight}
        fill="none"
        overflow="visible"
        shapeRendering="geometricPrecision"
        aria-hidden="true"
        className="block h-auto overflow-visible"
        style={{ width: `${resolvedWidth}px` }}
      >
        {svgData.paths.map((d, i) => (
          <path key={i} d={d} fill="currentColor" fillRule="evenodd" />
        ))}
      </svg>
    </span>
  );
}
