"use client";

import { ArrowsHorizontal } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import { useState } from "react";
import { arcoImages } from "./data";
import { Eyebrow } from "./ui";

const cases = [
  ["Clareamento", arcoImages.whiteningBeforeAfter, "Compare a tonalidade dos dentes nos dois registros."],
  ["Ortodontia", arcoImages.alignmentBeforeAfter, "Acompanhe o alinhamento durante o uso do aparelho. O caso ainda está em tratamento."],
];

export function ArcoResultsSection() {
  const [index, set] = useState(0);
  const [split, change] = useState(50);
  const [name, image, caption] = cases[index];
  return <section id="resultados" className="arc-results arc-block">
    <Eyebrow>Casos da clínica</Eyebrow>
    <div className="arc-row">
      <h2>Cada caso, <em>uma história.</em></h2>
      <div className="arc-tabs">{cases.map(([title], i) => (
        <button key={title} aria-pressed={index === i} onClick={() => { set(i); change(50); }}>{title}</button>
      ))}</div>
    </div>
    <div className="arc-compare" data-arc-in>
      <Image src={image} alt={`${name}, estágio atual`} fill sizes="90vw" />
      <div style={{ clipPath: `inset(0 ${100-split}% 0 0)` }}>
        <Image src={image} alt={`${name}, antes do tratamento`} fill sizes="90vw" />
      </div>
      <i style={{ left: split + "%" }}><ArrowsHorizontal size={26} /></i>
      <input type="range" min={0} max={100} value={split} onChange={e => change(Number(e.target.value))}
        aria-label="Comparar antes e atual" aria-valuetext={`${split}% da foto anterior`} />
    </div>
    <div className="arc-caption"><span>Antes</span><span>Arraste para comparar</span><span>Atual</span></div>
    <p>{caption} Os resultados variam de pessoa para pessoa.</p>
  </section>;
}
