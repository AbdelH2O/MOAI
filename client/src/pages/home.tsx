import { HeroSection } from "@/components/sections/hero-section";
import { MissionSection } from "@/components/sections/mission-section";
import { CompetitionFeatures } from "@/components/sections/competition-features";
import { NewsSection } from "@/components/sections/news-section";
import { SponsorsSection } from "@/components/sections/sponsors-section";
import { CTASection } from "@/components/sections/cta-section";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <MissionSection />
      <CompetitionFeatures />
      <NewsSection />
      <SponsorsSection />
      <CTASection />
    </div>
  );
}
