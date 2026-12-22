import { shinobiDisplay, shinobiText } from "../shinobi/fonts";
import { ShinobiStore } from "../shinobi/store";
import { ShinobiHeroBannerSection } from "../shinobi/hero-banner-section";
import { ShinobiFooter } from "../shinobi/footer";
import { ShinobiGuide } from "../shinobi/guide";
import { ShinobiManifestoSection } from "../shinobi/manifest-section";
import "../shinobi/shinobi.css";

export default function Landing21Shinobi() {
  return (
    <div id="inicio" className={`shinobi ${shinobiDisplay.variable} ${shinobiText.variable}`}>
      <ShinobiStore manifesto={<ShinobiManifestoSection />} guide={<ShinobiGuide />}>
        <ShinobiHeroBannerSection />
      </ShinobiStore>
      <ShinobiFooter />
    </div>
  );
}
