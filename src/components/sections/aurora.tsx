import Link from "next/link";
import { auroraDisplay, auroraText } from "@/components/aurora/fonts";
import { AuroraHeader } from "@/components/aurora/header";
import { AuroraHeroSection } from "@/components/aurora/hero-section";
import { AuroraConceptSection } from "@/components/aurora/concept-section";
import { AuroraResidencesSection } from "@/components/aurora/residences-section";
import { AuroraExperienceSection } from "@/components/aurora/experience-section";
import { AuroraGallerySection } from "@/components/aurora/gallery-section";
import { AuroraLocationSection } from "@/components/aurora/location-section";
import { AuroraContactSection, AuroraFaqSection } from "@/components/aurora/contact-section";
import { AuroraNatureSection } from "@/components/aurora/nature-section";
import { AuroraFooter } from "@/components/aurora/footer";
import { AuroraMotion } from "@/components/aurora/motion";
import "@/components/aurora/aurora.css";

export default function AuroraLanding() {
  return <AuroraMotion className={`${auroraDisplay.variable} ${auroraText.variable} aurora-page`}>
    <Link href="#o-aurora" className="aurora-skip">Pular para o conteúdo</Link>
    <AuroraHeader />
    <AuroraHeroSection />
    <AuroraConceptSection />
    <AuroraNatureSection />
    <AuroraResidencesSection />
    <AuroraExperienceSection />
    <AuroraGallerySection />
    <AuroraFaqSection />
    <AuroraLocationSection />
    <AuroraContactSection />
    <AuroraFooter />
  </AuroraMotion>;
}

