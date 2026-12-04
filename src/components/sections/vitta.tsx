import "../vitta/vitta.css";
import { VittaClinicSection } from "../vitta/clinic-section";
import { VittaFooter } from "../vitta/footer";
import { VittaHeader } from "../vitta/header";
import { VittaHeroSection } from "../vitta/hero-section";
import { VittaMotion } from "../vitta/motion";
import { VittaPrinciplesSection } from "../vitta/principles-section";
import { VittaProductsSection } from "../vitta/products-section";
import { VittaProtocolsSection } from "../vitta/protocols-section";
import { VittaSkinHealthSection } from "../vitta/skin-health-section";
import { display, inter } from "../vitta/fonts";

export default function VittaLandingPage() {
  return <div data-vitta-page className={`vt-page ${display.variable} ${inter.className}`}><VittaMotion /><VittaHeader /><VittaHeroSection /><VittaSkinHealthSection /><VittaProtocolsSection /><VittaClinicSection /><VittaPrinciplesSection /><VittaProductsSection /><VittaFooter /></div>;
}
