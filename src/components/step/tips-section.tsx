"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Wind, SunHorizon, Sneaker } from "@phosphor-icons/react";

const tips = [
  {
    Icon: Wind,
    title: "Depois do treino",
    detail: "Solte os cadarços e abra bem a língua do tênis. Deixe o ar circular antes de guardar o par.",
  },
  {
    Icon: SunHorizon,
    title: "Pegou chuva?",
    detail: "Retire o excesso de água com um pano e deixe o tênis secar à sombra, longe do secador e do sol direto.",
  },
  {
    Icon: Sneaker,
    title: "Na hora de guardar",
    detail: "Evite empilhar os pares. Deixe espaço entre eles para não amassar o cabedal ou riscar as laterais.",
  },
];

export function StepTipsSection() {
  const [index, setIndex] = useState(0);
  const { Icon, title, detail } = tips[index];
  const move = (by: number) => setIndex(i => (i + by + tips.length) % tips.length);

  return (
    <section className="st-tips" id="dicas">
      <div className="st-width">
        <h2>Entre uma limpeza e outra</h2>
        <div aria-live="polite" aria-atomic="true">
          <div key={title} className="st-tip">
            <Icon weight="duotone" aria-hidden />
            <div><h3>{title}</h3><p>{detail}</p></div>
          </div>
        </div>
        <div className="st-controls">
          <button onClick={() => move(-1)} aria-label="Dica anterior"><ArrowLeft /></button>
          <span>{index + 1} / {tips.length}</span>
          <button onClick={() => move(1)} aria-label="Próxima dica"><ArrowRight /></button>
        </div>
      </div>
    </section>
  );
}
