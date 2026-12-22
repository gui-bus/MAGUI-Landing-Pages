"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";

const places = [
  ["agro", "No campo", "Fileiras de painéis junto a uma plantação ao amanhecer", "Uma área de solo livre pode gerar energia para bombas de irrigação, câmaras frias e outras operações da propriedade."],
  ["garage", "No estacionamento", "Coberturas solares sobre carros estacionados", "As coberturas dão sombra aos veículos e aproveitam o espaço das vagas para gerar eletricidade."],
  ["pool", "Na área de lazer", "Pergolado com módulos solares semitransparentes sobre uma varanda", "Em uma varanda, módulos semitransparentes deixam passar parte da luz e desenham sombras que mudam ao longo do dia."],
];

export function KromaGallery() {
  const [current, setCurrent] = useState(0);
  const start = useRef<number | null>(null);
  const change = (step: number) => setCurrent(i => (i + step + places.length) % places.length);
  return (
    <section className="kr-gallery" id="aplicacoes" aria-label="Aplicações da energia solar"
      onTouchStart={e => { start.current = e.touches.length === 1 ? e.touches[0].clientX : null; }}
      onTouchEnd={e => {
        if (start.current === null) return;
        const delta = e.changedTouches[0].clientX - start.current;
        if (Math.abs(delta) > 65) change(delta < 0 ? 1 : -1);
        start.current = null;
      }}>
      {places.map(([file, , alt], i) => <Image key={file} src={`/images/kroma/${file}.webp`} fill sizes="100vw"
        alt={alt} aria-hidden={current !== i} />)}
      <div className="kr-wrap">
        <div className="kr-tabs">
          {places.map(([file, title], i) => <button key={file} aria-pressed={current === i} onClick={() => setCurrent(i)}>{title}</button>)}
        </div>
        <div className="kr-caption">
          <div aria-live="polite" aria-atomic="true">
            <div key={current}><h2>{places[current][1]}</h2><p>{places[current][3]}</p></div>
          </div>
          <div className="kr-arrows">
            <button onClick={() => change(-1)} aria-label="Foto anterior"><ArrowLeft /></button>
            <button onClick={() => change(1)} aria-label="Próxima foto"><ArrowRight /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
