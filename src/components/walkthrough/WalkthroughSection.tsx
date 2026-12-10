"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { WalkthroughMobile } from "@/components/walkthrough/WalkthroughMobile";

const WalkthroughDesktop = dynamic(
  () =>
    import("@/components/walkthrough/WalkthroughDesktop").then(
      (mod) => mod.WalkthroughDesktop
    ),
  {
    ssr: false,
    loading: () => <WalkthroughMobile reducedMotion={false} />,
  }
);

function hasWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

export function WalkthroughSection() {
  const [mode, setMode] = useState<"mobile" | "mobile-reduced" | "desktop">(
    "mobile"
  );

  useEffect(() => {
    const evaluate = () => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const conn = (
        navigator as Navigator & { connection?: { saveData?: boolean } }
      ).connection;
      const saveData = Boolean(conn?.saveData);

      const isDesktop = window.innerWidth >= 1024;

      if (reducedMotion) {
        setMode("mobile-reduced");
      } else if (isDesktop && !saveData && hasWebGL()) {
        setMode("desktop");
      } else {
        setMode("mobile");
      }
    };

    evaluate();
    window.addEventListener("resize", evaluate);
    return () => window.removeEventListener("resize", evaluate);
  }, []);

  if (mode === "desktop") {
    return <WalkthroughDesktop />;
  }

  return <WalkthroughMobile reducedMotion={mode === "mobile-reduced"} />;
}
