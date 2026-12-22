"use client";

import Image from "next/image";
import { useState } from "react";
import { Plus } from "@phosphor-icons/react";
import { sectors } from "./data";

export function KromaSolutionsSection() {
  const [active, setActive] = useState(-1);
  return <section className="kr-wrap kr-space kr-sol" id="solucoes">
    <div className="kr-title">
      <h2>Onde o sol<br />faz diferença.</h2>
      <p>Uma casa ganha vida no fim da tarde. Uma fábrica pode operar em três turnos. O ponto de partida é entender quando e como você usa energia.</p>
    </div>
    <div className="kr-cards">
      {sectors.map(({ name, photo, text }, i) => (
        <article key={name}>
          <Image src={`/images/kroma/${photo}.webp`} alt="" fill sizes="(max-width: 760px) 92vw, 31vw" />
          <h3><button aria-expanded={active === i} aria-controls={"kr-"+photo} onClick={() => setActive(active === i ? -1 : i)}>{name}<Plus /></button></h3>
          <div className="kr-fold" id={"kr-"+photo} aria-hidden={active !== i}><div><p>{text}</p></div></div>
        </article>
      ))}
    </div>
  </section>;
}
