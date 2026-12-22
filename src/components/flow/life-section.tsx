"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";
import { useState } from "react";

const species = [
  ["tang", "Tang-amarelo", "Zebrasoma flavescens", "O amarelo intenso se destaca entre as rochas. Ao planejar o aquário, reservamos áreas abertas para os deslocamentos desse nadador ativo."],
  ["hammer", "Coral-martelo", "Euphyllia", "As pontas dos tentáculos lembram pequenos martelos. O movimento da água dá ritmo à colônia e ajuda a orientar a escolha do lugar no recife."],
  ["shrimp", "Camarão-limpador", "Lysmata amboinensis", "As antenas brancas anunciam sua presença entre as pedras. De perto, você pode observar a interação desse pequeno crustáceo com os peixes."],
];

export function FlowLifeSection() {
  const [active, setActive] = useState(0);
  const move = (step: number) => setActive(i => (i+step+species.length)%species.length);
  const [, name, latin, copy] = species[active];
  return <section id="vivos" className="fl-life fl-space">
    <div className="fl-wrap">
      <div className="fl-window">
        {species.map(([file, title], i) => <button key={file} onClick={() => setActive(i)}
          aria-label={title} aria-pressed={i===active}>
          <Image src={`/images/flow/${file}.webp`} alt="" fill sizes="(max-width:760px) 56vw, 32vw" />
          <span>0{i+1}</span>
        </button>)}
      </div>
      <div>
        <span className="fl-chapter">01 / Habitantes</span>
        <h2>Vida <em>marinha.</em></h2>
        <div aria-live="polite">
          <div className="fl-specimen" key={name}>
            <h3>{name}</h3><i>{latin}</i><p>{copy}</p>
          </div>
        </div>
        <div className="fl-arrows">
          <button aria-label="Espécie anterior" onClick={() => move(-1)}><ArrowLeft /></button>
          <span>0{active+1} / 0{species.length}</span>
          <button aria-label="Próxima espécie" onClick={() => move(1)}><ArrowRight /></button>
        </div>
      </div>
    </div>
  </section>;
}
