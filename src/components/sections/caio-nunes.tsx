import { CaioHeader } from "@/components/caio-nunes/header";
import { CaioHeroSection } from "@/components/caio-nunes/hero-section";
import { CaioAboutSection } from "@/components/caio-nunes/about-section";
import { CaioPlanSection } from "@/components/caio-nunes/plan-section";
import { CaioPropertiesSection } from "@/components/caio-nunes/properties-section";
import { CaioHousingSection } from "@/components/caio-nunes/housing-section";
import { CaioFaqSection } from "@/components/caio-nunes/faq-section";
import { CaioContactSection } from "@/components/caio-nunes/contact-section";
import { CaioFooter } from "@/components/caio-nunes/footer";
import { CaioMotion } from "@/components/caio-nunes/motion";
import { caioDisplay, caioText } from "@/components/caio-nunes/fonts";
import s from "@/components/caio-nunes/page.module.css";

export default function CaioNunesLanding() {
  return (
    <div id="inicio" data-caio-page className={`${s.page} ${caioDisplay.variable} ${caioText.variable}`}>
      <CaioMotion />
      <CaioHeader />
      <CaioHeroSection />
      <CaioPropertiesSection />
      <CaioAboutSection />
      <CaioPlanSection />
      <CaioHousingSection />
      <CaioFaqSection />
      <CaioContactSection />
      <CaioFooter />
    </div>
  );
}
