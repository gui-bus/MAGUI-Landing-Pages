"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import { HavenMotionToggle } from "./motion-toggle";

const photos = [
  ["cachos", "Cliente sorri enquanto a profissional dá o toque final aos cachos."],
  ["barba", "Barbeiro penteia os cabelos de um cliente."],
  ["estudio", "Cadeiras verdes e espelhos ovais no salão iluminado pelo sol."],
];

export function HavenHeroSection() {
  const [index, setIndex] = useState(0);
  return (
    <section className="hn-hero" aria-label="Salão e barbearia Haven">
      {photos.map(([photo, alt], i) => (
        <Image key={photo} src={`/images/haven/${photo}.webp`} fill sizes="100vw"
          className="hn-scene" aria-hidden={index !== i} alt={alt} preload={i === 0} />
      ))}
      <div className="hn-wrap">
        <div className="hn-copy">
          <h1>Seu cabelo,<br />seu <span>tempo.
            <svg viewBox="0 0 318 32" fill="none" aria-hidden="true">
              <path d="M5 24Q132 -6 311 14Q208 9 123 27" pathLength="1" />
            </svg>
          </span></h1>
          <p>Salão e barbearia para pessoas autistas e neurodivergentes. Cada corte começa com uma conversa sobre o que faz você se sentir bem.</p>
          <Link className="hn-btn" href="#conversar">Planejar minha visita <ArrowUpRight /></Link>
        </div>
        <div className="hn-rail">
          <Link href="#sobre"><ArrowDown /> Conheça a Haven</Link>
          <HavenMotionToggle />
          <div className="hn-slider">
            <span aria-live="polite" aria-atomic="true">0{index+1} <i /> 03</span>
            <button className="hn-round" aria-label="Foto anterior" onClick={() => setIndex((index+2)%3)}><ArrowLeft /></button>
            <button className="hn-round" aria-label="Próxima foto" onClick={() => setIndex((index+1)%3)}><ArrowRight /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
