"use client";

import { ArrowLeft, ArrowRight } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import { useState } from "react";
import { arcoImages } from "./data";
import { Curve, Eyebrow } from "./ui";

const views = [
  ["Fachada", arcoImages.facade],
  ["Recepção", arcoImages.reception],
  ["Consultório", arcoImages.clinicRoom],
  ["Avaliação com o Dr. Sérgio", arcoImages.planning],
  ["Atendimento com o Dr. Mauro", arcoImages.bracesCare],
  ["Equipe da ARCO", arcoImages.team],
];

export function ArcoExperienceSection() {
  const [current, set] = useState(0);
  function move(direction: number) {
    set(i => (i + direction + views.length) % views.length);
  }
  return <section className="arc-tour arc-block arc-dark" id="clinica">
    <div className="arc-row">
      <div><Eyebrow>Por dentro da ARCO</Eyebrow><h2>Conheça <em>a clínica.</em></h2></div>
      <div className="arc-arrows">
        <button aria-label="Foto anterior" onClick={() => move(-1)}><ArrowLeft /></button>
        <button aria-label="Próxima foto" onClick={() => move(1)}><ArrowRight /></button>
      </div>
    </div>
    <figure className="arc-mobile-room">
      <Image key={current} src={views[current][1]} alt={views[current][0]} fill sizes="90vw" />
    </figure>
    <div className="arc-track">
      {views.map(([title, src], i) => (
        <button key={src} aria-label={title} aria-pressed={i === current} onClick={() => set(i)}>
          <Image src={src} alt="" fill sizes="(max-width:720px) 88vw, 60vw" />
        </button>
      ))}
    </div>
    <div className="arc-tour-caption" aria-live="polite"><span>0{current+1} / 0{views.length}</span>{views[current][0]}</div>
    <Curve />
  </section>;
}
