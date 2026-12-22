import { KromaContactSection } from "../kroma/contact-section";
import { EnergyFlow } from "../kroma/energy-flow";
import { KromaGallery } from "../kroma/gallery-section";
import { KromaFaq } from "../kroma/faq-section";
import { KromaFooter } from "../kroma/footer";
import { KromaHeader } from "../kroma/header";
import { KromaHeroSection } from "../kroma/hero-section";
import { KromaMonitoringSection } from "../kroma/monitoring-section";
import { KromaProcessSection } from "../kroma/process-section";
import { KromaSolutionsSection } from "../kroma/solutions-section";
import { body, display } from "../kroma/fonts";
import "../kroma/kroma.css";

export default function KromaLanding() {
  return (
    <main id="inicio" className={`kr-page ${body.variable} ${display.variable}`}>
      <KromaHeader />
      <KromaHeroSection />
      <KromaSolutionsSection />
      <EnergyFlow />
      <KromaProcessSection />
      <KromaGallery />
      <KromaMonitoringSection />
      <KromaContactSection><KromaFaq /></KromaContactSection>
      <KromaFooter />
    </main>
  );
}
