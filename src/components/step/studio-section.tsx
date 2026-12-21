import Image from "next/image";
import { StepProcessSection } from "./process-section";
import { StepTipsSection } from "./tips-section";
import { StepAccordion } from "./motion";

export function StepStudioSection() {
  return <>
    <section className="st-studio" id="estudio">
      <div className="st-wide">
        <Image src="/images/step/studio.webp" alt="Especialista da STEP examinando o couro de um tênis na bancada" fill sizes="100vw" />
        <h2 className="st-width">Por dentro<br />da STEP.</h2>
      </div>
      <StepProcessSection />
    </section>
    <StepTipsSection />
    <section className="st-width st-faq st-pad" id="duvidas">
      <h2>Dúvidas</h2>
      <StepAccordion items={[
        ["Quanto custa o serviço?", "O valor depende dos materiais e do tipo de cuidado. Envie fotos pelo WhatsApp para receber uma avaliação do seu par."],
        ["Vocês limpam camurça?", "Sim. Primeiro avaliamos a cor e a textura da camurça para escolher a técnica e a escova adequadas."],
        ["Toda mancha sai?", "Algumas manchas alteram a cor da fibra de forma permanente. Na avaliação, indicamos o que pode sair com a limpeza e o que pode exigir restauração."],
        ["Quando posso buscar meu tênis?", "Combinamos o prazo no orçamento, considerando o tratamento e o tempo de secagem de cada material. Avisamos pelo WhatsApp assim que o par estiver pronto."],
      ]} />
    </section>
  </>;
}
