"use client";

import Image from "next/image";
import { useState } from "react";
import { Plus } from "@phosphor-icons/react";

const equipment = [
  ["led", "Iluminação", "Uma luminária programável acompanha o ciclo do dia. Ajustamos a intensidade e a duração da luz às espécies e à profundidade do aquário."],
  ["wave", "Circulação", "O posicionamento das bombas cria caminhos para a água passar entre as rochas, alternando áreas de correnteza e de abrigo."],
  ["filter", "Filtragem", "Escolhemos os meios filtrantes e o skimmer, equipamento que separa resíduos por meio de pequenas bolhas de ar."],
];

export function FlowEquipmentSection() {
  const [active, setActive] = useState(0);
  return <section className="fl-wrap fl-gear" id="equipamentos">
    <span className="fl-chapter">02 / Equipamentos</span>
    <h2>Por trás <em>do vidro.</em></h2>
    <div className="fl-machines">
      {equipment.map(([id, name, text], i) => <article key={id}>
        <Image src={`/images/flow/${id}.webp`} alt="" fill sizes="(max-width:760px) 90vw, 30vw" />
        <h3><button aria-controls={"fl-"+id} aria-expanded={i===active} onClick={() => setActive(i===active ? -1 : i)}>
          {name}<Plus />
        </button></h3>
        <div id={"fl-"+id} aria-hidden={i!==active}><p>{text}</p></div>
      </article>)}
    </div>
  </section>;
}
