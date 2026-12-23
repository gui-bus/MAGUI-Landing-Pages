import { FloraWorkbench } from "@/components/flora/workbench";
import type { CSSProperties } from "react";
import { FloraStore } from "@/components/flora/departments";
import { FloraSeeds } from "@/components/flora/seeds";
import { FloraServices } from "@/components/flora/services";
import { FloraFooter } from "@/components/flora/footer";
import { floraFontClassName, floraFonts } from "@/components/flora/fonts";
import { FloraShowcase } from "@/components/flora/showcase";
import { FloraLightGuide, FloraTour } from "@/components/flora/discover";
import "@/components/flora/flora.css";

export default function FloraLanding() {
  return (
    <div className={`fg ${floraFontClassName}`} id="inicio" style={floraFonts as CSSProperties}>
      <FloraStore />
      <FloraShowcase />
      <FloraLightGuide />
      <FloraSeeds />
      <FloraWorkbench />
      <FloraServices />
      <FloraTour />
      <FloraFooter />
    </div>
  );
}
