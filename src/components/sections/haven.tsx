import "@/components/haven/haven.css";
import { HavenAnchorNavigation } from "@/components/haven/anchor-navigation";
import { HavenBrandSection } from "@/components/haven/brand-section";
import { HavenFaqSection } from "@/components/haven/faq-section";
import { HavenFirstVisitSection } from "@/components/haven/first-visit-section";
import { HavenFooter } from "@/components/haven/footer";
import { havenDisplay, havenText } from "@/components/haven/fonts";
import { HavenHeader } from "@/components/haven/header";
import { HavenHeroSection } from "@/components/haven/hero-section";
import { HavenMotion } from "@/components/haven/motion";
import { HavenServicesSection } from "@/components/haven/services-section";
import { HavenVisitSection } from "@/components/haven/visit-section";

export default function HavenLanding() {
  return (
    <div data-haven-page className={`hn-page ${havenDisplay.variable} ${havenText.variable}`}>
      <HavenMotion /><HavenAnchorNavigation /><HavenHeader /><HavenHeroSection /><HavenBrandSection />
      <HavenServicesSection /><HavenFirstVisitSection /><HavenVisitSection />
      <HavenFaqSection /><HavenFooter />
    </div>
  );
}
