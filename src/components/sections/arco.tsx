import { ArcoBooking } from "../arco/booking";
import { ArcoMotion } from "../arco/motion";
import { ArcoGuide } from "../arco/guide";
import { ArcoContact } from "../arco/contact";
import "../arco/arco.css";
import { ArcoCareSection } from "../arco/care-section";
import { ArcoExperienceSection } from "../arco/experience-section";
import { ArcoFooter } from "../arco/footer";
import { arcoAccent, arcoDisplay, arcoText } from "../arco/fonts";
import { ArcoHeader } from "../arco/header";
import { ArcoHeroSection } from "../arco/hero-section";
import { ArcoResultsSection } from "../arco/results-section";
import { ArcoTestimonialsSection } from "../arco/testimonials-section";
import { ArcoTreatmentsSection } from "../arco/treatments-section";

export default function ArcoLanding() {
  return (
    <main id="inicio" data-arco-page className={`arc ${arcoAccent.variable} ${arcoText.variable} ${arcoDisplay.variable}`}>
      <ArcoMotion />
      <ArcoHeader />
      <ArcoHeroSection />
      <ArcoBooking>
        <ArcoTreatmentsSection />
        <ArcoCareSection />
        <ArcoExperienceSection />
        <ArcoGuide />
        <ArcoResultsSection />
        <ArcoTestimonialsSection />
        <ArcoContact />
      </ArcoBooking>
      <ArcoFooter />
    </main>
  );
}
