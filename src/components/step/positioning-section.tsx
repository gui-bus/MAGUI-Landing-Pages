import Image from "next/image";
import { StepAccordion } from "./motion";

export function StepPositioningSection() {
  return <section className="st-width st-care st-pad" id="posicionamento">
    <div className="st-photo">
      <Image src="/images/step/care.webp" alt="Limpeza manual da malha de um tênis com escova e espuma" fill sizes="(max-width:760px) 90vw, 42vw" />
    </div>
    <div>
      <h2>De que seu par precisa?</h2>
      <StepAccordion initial={0} items={[
        ["Limpeza profunda", "Da malha à sola, usamos escovas e produtos diferentes para soltar a sujeira de cada superfície. Os cadarços são lavados à parte."],
        ["Higienização interna", "O foco é a parte de dentro do tênis. Cuidamos do forro, da língua e das palmilhas para remover resíduos de suor e reduzir odores."],
        ["Restauração visual", "Analisamos riscos, marcas de atrito e falhas de cor. Antes de qualquer retoque, explicamos quais marcas podem continuar visíveis."],
        ["Conservação", "Para quem alterna entre vários pares, fazemos a manutenção do acabamento e orientamos como guardar cada material entre um uso e outro."],
      ]} />
    </div>
  </section>;
}
