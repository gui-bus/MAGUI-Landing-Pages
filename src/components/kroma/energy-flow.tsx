"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight } from "@phosphor-icons/react";
import { Equipment, equipment } from "./ecosystemSection";

const points = [
  { x: 239, y: 110, title: "Captação", text: "A luz atinge as células do telhado. Mesmo com nuvens, os painéis podem produzir eletricidade, em menor quantidade." },
  { x: 509, y: 192, title: "Conversão", text: "O inversor recebe a energia dos painéis e a converte para alimentar os circuitos elétricos da casa." },
  { x: 206, y: 237, title: "Consumo", text: "Durante o dia, a geração pode atender à iluminação, à geladeira e a outros aparelhos em uso." },
  { x: 508, y: 255, title: "Reserva", text: "Em um sistema com bateria, parte da energia pode ficar armazenada para o período em que o sol já se pôs." },
];

export function EnergyFlow() {
  const [index, setIndex] = useState(0);
  const move = (by: number) => setIndex(i => (i + by + points.length) % points.length);
  return (
    <div className="kr-flow" id="energia">
      <div className="kr-wrap">
        <div className="kr-model">
          <Image src="/images/kroma/house.webp" width={1536} height={1024} sizes="(max-width: 900px) 100vw, 56vw"
            alt="Casa em corte com painéis no telhado, sala e equipamentos no cômodo à direita" />
          <svg viewBox="0 0 600 400" aria-hidden>
            <path d="M239 110H488Q509 110 509 131V192M509 192H225Q206 192 206 211V237M509 192V255" />
          </svg>
          {points.map(({ x, y, title }, i) => (
            <button key={title} aria-controls="produtos" style={{left: x/6+"%", top: y/4+"%"}}
              aria-label={title} aria-pressed={index === i} onClick={() => setIndex(i)}>{i+1}</button>
          ))}
        </div>
        <div>
          <h2>O caminho <br />da energia.</h2>
          <div aria-live="polite" aria-atomic="true">
            <div className="kr-explain" key={index}>
              <h3>{index+1}. {points[index].title}</h3>
              <p>{points[index].text}</p>
            </div>
          </div>
          <div className="kr-arrows">
            <button onClick={() => move(-1)} aria-label="Etapa anterior"><ArrowLeft /></button>
            <button onClick={() => move(1)} aria-label="Próxima etapa"><ArrowRight /></button>
            <Link href={"#item-" + equipment[index].photo}>Ver detalhes <ArrowDown /></Link>
          </div>
        </div>
      </div>
      <Equipment current={index} select={setIndex} />
    </div>
  );
}
