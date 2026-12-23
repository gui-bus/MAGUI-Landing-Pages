"use client";

import Image from "next/image";
import { useState } from "react";
import { FloraHero } from "./hero-section";
import { aisles } from "./data";

export function FloraStore() {
  const [index, choose] = useState(0);
  const aisle = aisles[index];
  return (
    <>
      <FloraHero choose={choose} />
      <section id="loja" className="fg-stock">
        <span className="fg-kicker">Conheça os setores</span>
        <h2>O que você procura?</h2>
        <div className="fg-tabs" role="group" aria-label="Setores">
          {aisles.map(({name},i) => <button key={name} aria-pressed={index === i} onClick={() => choose(i)}>{name}</button>)}
        </div>
        <div key={aisle.name} className="fg-shelves" aria-live="polite">
          {aisle.items.map(([photo,name,varieties,detail]) => (
            <article key={photo}>
              <figure><Image src={`/images/flora/${photo}.webp`} fill sizes="(max-width: 720px) 88vw, 30vw" alt={name} /></figure>
              <div><h3>{name}</h3><strong>{varieties}</strong><p>{detail}</p></div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
