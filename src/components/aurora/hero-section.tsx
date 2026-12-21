"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AuroraWave } from "./wave";
import { ArrowDown, ArrowLeft, ArrowRight } from "@phosphor-icons/react";

const views = [
  ["aurHero", "Fachada", "Terraços em concreto e madeira com vista para a piscina entre palmeiras"],
  ["alto", "Cobertura", "Deque da cobertura ao nascer do sol, com vista para a costa"],
  ["convivio", "Lounge", "Pavilhão iluminado ao anoitecer"],
];

export function AuroraHeroSection() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPlaying(!motion.matches);
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setActive((active + 1) % views.length), 6000);
    return () => window.clearTimeout(timer);
  }, [active, playing]);

  return <section className="au-hero" aria-label="Aurora em Camburi">
    {views.map(([image, , alt], i) =>
      <Image key={image} className="au-scene" src={`/images/aurora/${image}.webp`} fill sizes="100vw" preload={i === 0} alt={alt} aria-hidden={active !== i} />
    )}
    <h1>
      <Image src="/images/aurora/aurora-luz.svg" alt="Aurora" width={782} height={116} preload />
      <span>Residências em Camburi</span>
    </h1>
    <div className="au-wrap au-controls">
      <span aria-live={playing ? "off" : "polite"}>0{active+1} <i /> {views[active][1]}</span>
      <Link href="#o-aurora">Explorar <ArrowDown /></Link>
      <div>
        <button aria-label="Vista anterior" onClick={() => setActive((active+views.length-1)%views.length)}><ArrowLeft /></button>
        <button aria-label="Próxima vista" onClick={() => setActive((active+1)%views.length)}><ArrowRight /></button>
      </div>
    </div>
    <AuroraWave />
  </section>;
}
