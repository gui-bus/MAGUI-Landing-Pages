"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { flowLink, reefs } from "./data";

export function FlowReefSection() {
  const [active, setActive] = useState(1);
  const reef = reefs[active];
  return <section className="fl-wrap fl-space fl-reefs" id="reefs">
    <h2>Qual recife combina <em>com você?</em></h2>
    <div className="fl-aquariums">
      {reefs.map(({ name, photo, size }, i) => (
        <button key={photo} aria-pressed={i === active} aria-controls="fl-choice" onClick={() => setActive(i)}>
          <Image src={`/images/flow/${photo}.webp`} alt="" fill sizes="(max-width:760px) 64vw, 34vw" />
          <span>{name}<small>{size}</small></span>
        </button>
      ))}
    </div>
    <div className="fl-choice" id="fl-choice" aria-live="polite">
      <p key={reef.name}>{reef.text}</p>
      <Link target="_blank" rel="noopener noreferrer" className="fl-btn" href={flowLink("Oi, FLOW! Quero planejar um aquário. Minha escolha foi " + reef.name + " (" + reef.size + ").")}>Planejar meu aquário <ArrowUpRight /></Link>
    </div>
  </section>;
}
