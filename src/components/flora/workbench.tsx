"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus } from "@phosphor-icons/react/ssr";

const tools = [
  { x: 77, y: 45, title: "Regador", text: "Para as primeiras regas, escolha um crivo com furos pequenos. A água cai como uma chuva leve e mantém as sementes no lugar." },
  { x: 14, y: 64, title: "Luvas de jardim", text: "Experimente fechar a mão com as luvas. Uma boa medida deixa os dedos livres para segurar a muda sem apertar o torrão." },
  { x: 40, y: 78, title: "Pás de transplante", text: "A pá mais larga ajuda a encher os vasos. A estreita abre espaço entre as mudas sem mexer nas raízes vizinhas." },
  { x: 75, y: 80, title: "Tesoura de poda", text: "Compare a abertura dos cabos e o encaixe na palma da mão. Para ramos verdes, procure um modelo com lâminas que deslizam uma sobre a outra." },
];

export function FloraWorkbench() {
  const [active, select] = useState(0);
  return (
    <section className="fg-bench" id="ferramentas">
      <div>
        <span className="fg-kicker">Ferramentas</span>
        <h2>O que levar<br />pro jardim?</h2>
        <p>Toque nos pontos da foto para conhecer cada ferramenta.</p>
      </div>
      <figure>
        <Image src="/images/flora/ferramentas.webp" width={621} height={621} sizes="(max-width:760px) 90vw, 42vw" alt="Regadores, luvas, pás e tesoura sobre a bancada de madeira" />
        {tools.map(({title,x,y}, i) => (
          <button key={title} aria-label={title} aria-pressed={active === i} style={{left:x+"%",top:y+"%"}} onClick={() => select(i)}>
            <Plus weight="bold" />
          </button>
        ))}
      </figure>
      <article aria-live="polite">
        <div key={active}>
          <span>0{active+1} / 04</span>
          <h3>{tools[active].title}</h3>
          <p>{tools[active].text}</p>
        </div>
      </article>
    </section>
  );
}
