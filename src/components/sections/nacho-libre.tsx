import { Duel } from "@/components/nacho-libre/duel";
import { Kitchen } from "@/components/nacho-libre/kitchen";
import { display, poster, text } from "@/components/nacho-libre/fonts";
import { NachoHeader } from "@/components/nacho-libre/header";
import { NachoHero } from "@/components/nacho-libre/hero-section";
import { NachoMenu } from "@/components/nacho-libre/menu-section";
import { MatchNight, HouseGuide } from "@/components/nacho-libre/experience-section";
import { NachoFooter } from "@/components/nacho-libre/footer";
import "@/components/nacho-libre/nacho.css";

export default function NachoLibre() {
  return (
    <div id="inicio" className={`nl ${display.variable} ${text.variable} ${poster.variable}`}>
      <NachoHeader />
      <NachoHero />
      <NachoMenu />
      <Duel />
      <Kitchen />
      <MatchNight />
      <HouseGuide />
      <NachoFooter />
    </div>
  );
}
