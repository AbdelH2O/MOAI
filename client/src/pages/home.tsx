import { HeroSection } from "@/components/sections/hero-section";
import { MissionSection } from "@/components/sections/mission-section";
import { CompetitionFeatures } from "@/components/sections/competition-features";
import { CTASection } from "@/components/sections/cta-section";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <MissionSection />
      <CompetitionFeatures />
      <CTASection />
    </div>
  );
}
