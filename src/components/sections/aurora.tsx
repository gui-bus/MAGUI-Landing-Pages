import { auroraDisplay, auroraText } from "@/components/aurora/fonts";
import { AuroraHeader } from "@/components/aurora/header";
import { AuroraHeroSection } from "@/components/aurora/hero-section";
import { AuroraConceptSection } from "@/components/aurora/concept-section";
import { AuroraResidencesSection } from "@/components/aurora/residences-section";
import { AuroraExperienceSection } from "@/components/aurora/experience-section";
import { AuroraLocationSection } from "@/components/aurora/location-section";
import { AuroraMarquee } from "@/components/aurora/marquee-section";
import { AuroraContactSection } from "@/components/aurora/contact-section";
import { AuroraContactForm } from "@/components/aurora/contact-form";
import { AuroraFooter } from "@/components/aurora/footer";
import "@/components/aurora/aurora.css";

export default function AuroraLanding() {
  return <div id="inicio" className={`${auroraDisplay.variable} ${auroraText.variable} aurora-page`}>
    <AuroraHeader />
    <AuroraHeroSection />
    <AuroraConceptSection />
    <AuroraResidencesSection />
    <AuroraExperienceSection />
    <AuroraMarquee />
    <AuroraLocationSection />
    <AuroraContactSection />
    <AuroraContactForm />
    <AuroraFooter />
  </div>;
}
