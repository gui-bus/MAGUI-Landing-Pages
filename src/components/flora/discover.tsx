"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight } from "@phosphor-icons/react/ssr";

const light = [
  ["Sol direto", "varanda", "echeveria", "Rosa-de-pedra", "Na varanda ensolarada, escolha um vaso com boa drenagem. Se a muda veio de um lugar protegido, acostume-a ao sol aos poucos."],
  ["Luz filtrada", "casa", "monstera", "Costela-de-adão", "Uma cortina leve deixa passar a claridade e protege as folhas do sol mais forte. Reserve espaço nas laterais para as folhas novas."],
  ["Meia-sombra", "estudio", "fern", "Samambaia", "Escolha um lugar claro e protegido do vento. Uma prateleira alta deixa as folhas crescerem em cascata."],
];

export function FloraLightGuide() {
  const [selection, choose] = useState(1);
  const [,room,plant,name,tip] = light[selection];
  return (
    <section id="luz" className="fg-light">
      <div>
        <span className="fg-kicker">Guia de plantas</span>
        <h2>Como é a luz<br />na sua casa?</h2>
        <div className="fg-tabs" role="group" aria-label="Luz do ambiente">
          {light.map(([label],i) => <button key={label} aria-pressed={i === selection} onClick={() => choose(i)}>{label}</button>)}
        </div>
        <div aria-live="polite" className="fg-advice">
          <div key={plant}><h3>{name}</h3><p>{tip}</p></div>
        </div>
      </div>
      <figure>
        <Image key={room} src={`/images/flora/${room}.webp`} alt="" fill sizes="(max-width:760px) 90vw, 44vw" />
        <Image key={plant} src={`/images/flora/${plant}.webp`} alt={name} width={621} height={621} sizes="(max-width:760px) 32vw, 14vw" />
      </figure>
    </section>
  );
}

const stops = [
  ["garden", "Corredor das flores", "Descubra as cores da semana entre gérberas, hortênsias e margaridas."],
  ["viveiro", "Estufa tropical", "Passe por baixo das samambaias e compare o porte das folhagens."],
  ["prateleira", "Galeria de vasos", "Aproxime a planta dos vasos e compare as cores e as texturas."],
  ["balcao", "Balcão da Flora", "Mostre uma foto do seu espaço e tire dúvidas de cultivo com a equipe."],
];

export function FloraTour() {
  const [current, open] = useState(0);
  return (
    <section className="fg-tour" id="passeio">
      <span className="fg-kicker">Por dentro da loja</span>
      <h2>Um passeio pela Flora.</h2>
      <div role="group" aria-label="Ambientes da loja">
        {stops.map(([photo,title,copy],i) => (
          <button key={photo} aria-label={title} aria-expanded={i === current} onClick={() => open(i)}>
            <Image src={`/images/flora/${photo}.webp`} fill sizes="(max-width:760px) 90vw, 54vw" alt="" />
            <span>0{i+1}<ArrowUpRight /></span>
            <strong>{title}</strong>
            <small hidden={i !== current}>{copy}</small>
          </button>
        ))}
      </div>
    </section>
  );
}
