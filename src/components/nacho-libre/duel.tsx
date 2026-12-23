"use client";

import Image from "next/image";
import { useState } from "react";
import { assets } from "./data";

const sides = [
  { title: "El Taco", tip: "No seu canto, tacos de carne com bastante limão. Entre um e outro, divida os nachos com a torcida." },
  { title: "El Burrito", tip: "Você escolheu o peso-pesado. Vá de burrito com arroz, carne e feijão e complete com uma colher de salsa." },
];

export function Duel() {
  const [pick, setPick] = useState<number | null>(null);
  return (
    <section id="duelo" className="nl-duel">
      <h2 className="nl-reveal">Duelo da casa</h2>
      <p>Escolha seu campeão e descubra a sugestão da cozinha.</p>
      <div className="nl-rivals">
        {sides.map(({ title }, i) => (
          <button key={title} onClick={() => setPick(i)} aria-pressed={pick === i}>
            <Image src={assets + "duelo-" + i + ".webp"} alt="" width={680} height={680} />
            <span>{title}</span>
          </button>
        ))}
        <b aria-hidden="true">VS</b>
      </div>
      <div aria-live="polite">
        {pick !== null && <p className="nl-result" key={pick}>{sides[pick].tip}</p>}
      </div>
    </section>
  );
}
