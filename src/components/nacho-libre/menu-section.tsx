"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import { dishes as allDishes, assets } from "./data";
import { MavelliLink } from "./mavelli-link";

const dishes = allDishes.slice(0, 4);

export function NachoMenu() {
  const [index, select] = useState(0);
  const dish = dishes[index];
  return (
    <section className="nl-menu" id="menu">
      <Image className="nl-ring" src={assets + "ringue.webp"} width={1536} height={1024} alt="" />
      <h2 className="nl-reveal">No ringue</h2>
      <div className="nl-tabs" role="group" aria-label="Escolha do cardápio">
        {dishes.map(({ name }, i) => <button key={name} aria-pressed={i === index} onClick={() => select(i)}>{name}</button>)}
      </div>
      <div className="nl-bout">
        <figure key={dish.id}>
          <Image src={assets + "ring-" + dish.id + ".webp"} width={506} height={506} alt={dish.name} />
          <figcaption>{dish.note}</figcaption>
        </figure>
        <div className="nl-score">
          <div className="nl-switch">
            <button aria-label="Prato anterior" onClick={() => select((index + dishes.length - 1) % dishes.length)}><ArrowLeft /></button>
            Round 0{index + 1} / 0{dishes.length}
            <button aria-label="Próximo prato" onClick={() => select((index + 1) % dishes.length)}><ArrowRight /></button>
          </div>
          <div aria-live="polite"><h3 key={dish.id}>{dish.name}</h3><p>{dish.text}</p></div>
          <MavelliLink />
        </div>
      </div>
    </section>
  );
}
