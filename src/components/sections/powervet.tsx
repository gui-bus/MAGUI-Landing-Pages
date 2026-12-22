import { PowervetVisitFlow } from "../powervet/booking";
import { PowervetMotion } from "../powervet/motion";
import { PowervetFaqSection } from "../powervet/faq-section";
import { PowervetFooter } from "../powervet/footer";
import { powervetDisplay, powervetText } from "../powervet/fonts";
import { PowervetHeader } from "../powervet/header";
import { PowervetStructureSection } from "../powervet/structure-section";
import { PowervetServices, PowervetTeam } from "../powervet/team-services-section";
import { Visit } from "../powervet/visit";
import { Notebook } from "../powervet/notebook";
import "../powervet/powervet.css";

export default function PowervetLanding() {
  return (
    <div id="inicio" className={`pvt ${powervetText.variable} ${powervetDisplay.variable}`}>
      <PowervetMotion />
      <PowervetHeader />
      <PowervetVisitFlow>
        <PowervetServices />
        <PowervetStructureSection />
        <PowervetTeam />
        <Notebook />
        <Visit />
        <PowervetFaqSection />
      </PowervetVisitFlow>
      <PowervetFooter />
    </div>
  );
}
