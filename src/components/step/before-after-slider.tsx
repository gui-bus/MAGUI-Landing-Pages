"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowsHorizontal } from "@phosphor-icons/react";

export function BeforeAfterSlider() {
  const [position, setPosition] = useState(50);
  return <div className="st-compare">
    <Image src="/images/step/clean.webp" alt="Tênis de couro branco após a limpeza" fill sizes="(max-width: 760px) 92vw, 65vw" />
    <Image src="/images/step/mud.webp" alt="Tênis coberto de lama seca" fill sizes="(max-width: 760px) 92vw, 65vw" style={{clipPath: `inset(0 ${100-position}% 0 0)`}} />
    <span style={{left: position+"%"}}><ArrowsHorizontal weight="bold" /></span>
    <input type="range" min="0" max="100" value={position} aria-label="Comparar antes e depois" aria-valuetext={position+"% da imagem antes da limpeza"} onChange={e => setPosition(e.target.valueAsNumber)} />
  </div>;
}
