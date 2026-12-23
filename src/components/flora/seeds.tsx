"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react/ssr";

const seeds = [
  ["girassol", "Girassol", "Para florir", "Para cultivar em vaso, procure sementes de girassol-anão. Se tiver um canteiro ensolarado e espaço em altura, experimente as variedades altas."],
  ["tomate", "Tomate-cereja", "Para colher", "Escolha um local com bastante sol. Na bancada da horta, peça também um tutor para sustentar os ramos quando os frutos começarem a pesar."],
  ["manjericao", "Manjericão", "Para temperar", "Um vaso perto da cozinha facilita a colheita. Quando a muda estiver bem estabelecida, colha as pontas dos ramos para estimular a ramificação."],
];

export function FloraSeeds() {
  const [step, change] = useState(0);
  const [,name,use,tip] = seeds[step];
  return (
    <section id="sementes" className="fg-seeds">
      <div>
        <span className="fg-kicker">Sementes e mudas</span>
        <h2>O que vai nascer<br />na sua casa?</h2>
        <div className="fg-seed-copy" aria-live="polite">
          <div key={name}><span>{use}</span><h3>{name}</h3><p>{tip}</p></div>
        </div>
        <div className="fg-arrows">
          <button aria-label="Semente anterior" onClick={() => change((step + seeds.length - 1) % seeds.length)}><ArrowLeft /></button>
          0{step + 1} / 0{seeds.length}
          <button aria-label="Próxima semente" onClick={() => change((step + 1) % seeds.length)}><ArrowRight /></button>
        </div>
      </div>
      <div className="fg-deck">
        {seeds.map(([id,label],i) => <figure key={id} data-depth={(i-step+seeds.length)%seeds.length} aria-hidden={i!==step}>
          <Image src={`/images/flora/${id}.webp`} width={621} height={621} alt={label} />
          <figcaption>{label}<small>Flora · 0{i+1}</small></figcaption>
        </figure>)}
      </div>
    </section>
  );
}
