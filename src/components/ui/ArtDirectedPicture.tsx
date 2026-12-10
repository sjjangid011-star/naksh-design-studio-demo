import { getImageProps } from "next/image";
import type { ArtDirectedAsset } from "@/data/assets";
import { Placeholder } from "@/components/ui/Placeholder";

interface ArtDirectedPictureProps {
  asset: ArtDirectedAsset;
  sizes: string;
  priority?: boolean;
  desktopMediaQuery?: string;
  className?: string;
  imgClassName?: string;
}

export function ArtDirectedPicture({
  asset,
  sizes,
  priority = false,
  desktopMediaQuery = "(min-width: 1024px)",
  className = "",
  imgClassName = "h-full w-full object-cover",
}: ArtDirectedPictureProps) {
  if (asset.isPlaceholder || !asset.desktop.src || !asset.mobile.src) {
    return (
      <div
        className={`flex h-full w-full flex-col items-start justify-end border border-dashed border-laterite/70 bg-paper-2 p-5 ${className}`}
      >
        <Placeholder active label="Placeholder">
          <span className="text-[14px] text-ink-2">
            {asset.placeholderNote || asset.alt}
          </span>
        </Placeholder>
      </div>
    );
  }

  const desktopWebp = asset.desktop.src.replace(/\.avif$/, ".webp");
  const mobileWebp = asset.mobile.src.replace(/\.avif$/, ".webp");

  const mobile = getImageProps({
    src: mobileWebp,
    alt: asset.alt,
    width: asset.mobile.width,
    height: asset.mobile.height,
    sizes,
    priority,
    unoptimized: true,
  });

  return (
    <picture className={`block h-full w-full ${className}`}>
      <source
        media={desktopMediaQuery}
        srcSet={asset.desktop.src}
        type="image/avif"
      />
      <source
        media={desktopMediaQuery}
        srcSet={desktopWebp}
        type="image/webp"
      />
      <source srcSet={asset.mobile.src} type="image/avif" />
      <img
        {...mobile.props}
        alt={asset.alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding={priority ? "sync" : "async"}
        style={{
          ...mobile.props.style,
          backgroundImage: `url("${asset.mobile.blurDataURL}")`,
          backgroundSize: "cover",
        }}
        className={imgClassName}
      />
    </picture>
  );
}
