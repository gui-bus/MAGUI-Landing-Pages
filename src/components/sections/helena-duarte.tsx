import { HelenaMarquee } from "@/components/helena-duarte/marquee";
import { HelenaHeader } from "@/components/helena-duarte/header";
import { HelenaHeroSection } from "@/components/helena-duarte/hero-section";
import { HelenaPropertiesSection } from "@/components/helena-duarte/properties-section";
import { HelenaAboutSection } from "@/components/helena-duarte/about-section";
import { HelenaNeighborhoodsSection } from "@/components/helena-duarte/neighborhoods-section";
import { HelenaProcessSection } from "@/components/helena-duarte/process-section";
import { HelenaFaqSection } from "@/components/helena-duarte/faq-section";
import { HelenaContactSection } from "@/components/helena-duarte/contact-section";
import { HelenaMotion } from "@/components/helena-duarte/motion";
import { HelenaFooter } from "@/components/helena-duarte/footer";
import { helenaDisplay, helenaText } from "@/components/helena-duarte/fonts";
import s from "@/components/helena-duarte/page.module.css";
export default function HelenaDuarteLanding() {
  return (
    <div data-helena-page className={`${s.page} ${helenaDisplay.variable} ${helenaText.variable}`}>
      <HelenaMotion />
      <HelenaHeader />
      <HelenaHeroSection />
      <HelenaAboutSection />
      <HelenaMarquee />
      <HelenaNeighborhoodsSection />
      <HelenaPropertiesSection />
      <HelenaProcessSection />
      <section id="contato" className={s.consultation} aria-label="Dúvidas e contato">
        <HelenaFaqSection />
        <HelenaContactSection />
      </section>
      <HelenaFooter />
    </div>
  );
}
