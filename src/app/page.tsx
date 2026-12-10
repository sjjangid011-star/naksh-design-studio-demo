import { HeroSection } from "@/components/sections/HeroSection";
import { StatementSection } from "@/components/sections/StatementSection";
import { WalkthroughSection } from "@/components/walkthrough/WalkthroughSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ClosingCta } from "@/components/layout/ClosingCta";
import { ASSETS } from "@/data/assets";

export default function HomePage() {
  return (
    <>
      <link
        rel="preload"
        as="image"
        href={ASSETS.heroLiving.mobile.src}
        type="image/avif"
        media="(max-width: 767px)"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        href={ASSETS.heroLiving.desktop.src}
        type="image/avif"
        media="(min-width: 768px)"
        fetchPriority="high"
      />

      <HeroSection />
      <StatementSection />
      <WalkthroughSection />
      <ProjectsSection />
      <ServicesSection />
      <ProcessSection />
      <FaqSection />
      <ClosingCta />
    </>
  );
}
