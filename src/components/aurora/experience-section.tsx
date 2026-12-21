"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "@phosphor-icons/react";
import { spaces } from "./data";

export function AuroraExperienceSection() {
  const [active, select] = useState(0);
  return <section id="experiencias" className="au-spaces" aria-label="Áreas comuns">
    {spaces.map(({ image, name }, i) =>
      <Image key={image} className="au-scene" src={`/images/aurora/${image}.webp`} alt={name} aria-hidden={active !== i} fill sizes="100vw" />)}
    <div className="au-wrap">
      <p className="au-note">Áreas comuns</p>
      {spaces.map(({ name },i) => <button key={name} aria-pressed={active === i}
        onClick={() => select(i)} onPointerEnter={e => { if (e.pointerType === "mouse") select(i); }}>
        {name}<ArrowRight />
      </button>)}
      <p aria-live="polite" key={active}>{spaces[active].text}</p>
    </div>
  </section>;
}
