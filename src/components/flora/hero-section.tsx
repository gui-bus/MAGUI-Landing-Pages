"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight } from "@phosphor-icons/react/ssr";
import { useEffect, useState } from "react";
import { FloraHeader } from "./header";

const scenes = [
  ["florista", "O viveiro", "Seu jardim", "começa aqui.", "Visite a Flora em São Paulo. Flores, plantas, vasos, sementes e tudo para cuidar do seu jardim.", "Explorar a loja", "loja"],
  ["canteiro", "As flores", "Cores da", "estação.", "Caminhe entre dálias, gérberas e orquídeas. A cada florada, uma nova combinação nas bancadas.", "Conhecer as flores", "loja"],
  ["prateleira", "Os vasos", "Barro, cor", "e textura.", "Compare acabamentos e tamanhos. Na loja, você pode experimentar a combinação com a sua planta.", "Ver os vasos", "loja"],
  ["maos", "O plantio", "Tudo nasce", "da semente.", "Encontre sementes de flores, hortaliças e temperos para começar a cultivar em casa.", "Escolher sementes", "sementes"],
];

export function FloraHero({ choose }: {choose: (index: number) => void}) {
  const [active, setActive] = useState(0);
  const [running, setRunning] = useState(false);
  const [file, , first, last, copy, action, id] = scenes[active];

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    const sync = () => setRunning(motion.matches);
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setActive((active + 1) % scenes.length), 7500);
    return () => clearTimeout(timer);
  }, [running, active]);

  return (
    <section className="fg-hero" aria-label="Flora Garden Center" data-moving={running}>
      <div className="fg-film">
        {scenes.map(([photo], i) => (
          <Image key={photo} src={`/images/flora/${photo}.webp`} alt="" fill sizes="100vw"
            preload={i === 0} data-current={i === active} />
        ))}
      </div>
      <FloraHeader />
      <div className="fg-lead">
        <span className="fg-kicker">Flora Garden Center • São Paulo</span>
        <h1 key={file}><span>{first}</span><span>{last}</span></h1>
        <p key={copy}>{copy}</p>
        <Link className="fg-action" href={`#${id}`} onClick={() => choose(active)}>{action}<ArrowDownRight /></Link>
      </div>
      <div className="fg-reel">
        {scenes.map(([photo,title], i) => (
          <button aria-label={title} aria-pressed={i === active} key={photo} onClick={() => setActive(i)}>
            <Image src={`/images/flora/${photo}-mini.webp`} width={220} height={153} alt="" />
            <span>{title}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
