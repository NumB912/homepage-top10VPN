"use client"
import { GuidesResourcesSection } from "./component/GuidesResourcesSection";
import { VpnComparisonSection } from "./component/VpnComparisonSection";
import { VpnExpertiseSection } from "./component/VpnExpertiseSection";
import { VpnHeroSection } from "./component/VpnHeroSection";
import {FeaturedInLogos} from "./component/FeaturedInLogos"
import {Footer} from "./component/Footer"
export default function Home() {
  return (
    <main className="min-h-screen bg-[linear-gradient(0deg,#ffffff_63%,#f3ebff_96%)]">
      <VpnHeroSection />
      <VpnExpertiseSection />
      <VpnComparisonSection />
      <GuidesResourcesSection />
      <FeaturedInLogos/>
      <Footer/>
    </main>
  );
}
