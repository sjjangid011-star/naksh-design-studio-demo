"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { Placeholder } from "@/components/ui/Placeholder";

export function StudioMap() {
  const [loaded, setLoaded] = useState(false);
  const embedUrl = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL;

  if (loaded && embedUrl) {
    return (
      <div className="aspect-[4/3] w-full overflow-hidden border border-line bg-paper-2">
        <iframe
          title="Naksh Design Studio location map"
          src={embedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full border-0"
        />
      </div>
    );
  }

  return (
    <div className="border border-line bg-paper-2 p-6">
      <div className="flex items-start gap-3">
        <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-ink-2" aria-hidden="true" />
        <div>
          <p className="text-[16px] font-medium text-ink">Studio location</p>
          <div className="mt-1 text-[15px] text-ink-2">
            <Placeholder active={siteConfig.address.isPlaceholder}>
              <span>
                {siteConfig.address.line1}, {siteConfig.address.city}
              </span>
            </Placeholder>
          </div>
          {loaded && !embedUrl ? (
            <p className="mt-3 text-[14px] text-ink-2">
              Interactive map embed will load once the studio coordinates (`NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL`) are configured before launch.
            </p>
          ) : (
            <button
              type="button"
              onClick={() => setLoaded(true)}
              className="mt-4 inline-flex min-h-[48px] items-center justify-center rounded-control border border-ink bg-paper px-5 text-[15px] font-medium text-ink hover:bg-ink hover:text-paper transition-colors duration-150"
            >
              Load map
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
