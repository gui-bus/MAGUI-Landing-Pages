import "@/components/haven/haven.css";
import { HavenHeader } from "@/components/haven/header";
import { HavenHeroSection } from "@/components/haven/hero-section";
import { HavenBrandSection } from "@/components/haven/brand-section";
import { HavenServicesSection } from "@/components/haven/services-section";
import { HavenSelection, HavenServiceMenu } from "@/components/haven/service-menu";
import { HavenComfort } from "@/components/haven/comfort-section";
import { HavenGallery } from "@/components/haven/salon-gallery";
import { HavenFirstVisitSection } from "@/components/haven/first-visit-section";
import { HavenFaqSection } from "@/components/haven/faq-section";
import { HavenVisitPlanner } from "@/components/haven/visit-planner";
import { HavenFooter } from "@/components/haven/footer";
import { havenDisplay, havenText } from "@/components/haven/fonts";

export default function HavenLanding() {
  return (
    <div id="inicio" data-haven-page className={`hn-page ${havenDisplay.variable} ${havenText.variable}`}>
      <HavenHeader />
      <HavenHeroSection />
      <HavenBrandSection />
      <HavenSelection>
        <HavenServiceMenu />
        <HavenServicesSection />
        <HavenFirstVisitSection />
        <HavenComfort />
        <HavenGallery />
        <HavenFaqSection />
        <HavenVisitPlanner />
      </HavenSelection>
      <HavenFooter />
    </div>
  );
}
