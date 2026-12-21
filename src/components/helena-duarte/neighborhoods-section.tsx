"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { properties, money } from "./data";
import s from "./page.module.css";

const places = [
  { name: "Jardim Botânico", text: "Na visita, observo a incidência do sol na varanda e o trajeto a pé até o parque.", image: "residencial-jardim-botanico.webp", alt: "Edifícios residenciais próximos à área verde do Jardim Botânico" },
  { name: "Cabral", text: "Aqui, vale comparar a posição das janelas com o movimento da rua e conferir os acessos à garagem.", image: "residencial-cabral.webp", alt: "Edifícios com varandas em rua arborizada do Cabral" },
  { name: "Santa Felicidade", text: "Ao visitar uma casa, avalio a privacidade do jardim e a integração entre os ambientes internos e externos.", image: "residencial-santa-felicidade.webp", alt: "Rua residencial com casas e jardins em Santa Felicidade" },
];

export function HelenaNeighborhoodsSection() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const place = places[active];
  const property = properties.find(item => item.neighborhood === place.name)!;
  return <section id="regioes" className={s.placesExperience} aria-labelledby="helena-places-title">
    <h2 id="helena-places-title">Onde morar em Curitiba?</h2>
    <div className={s.placesStage}>
      <div className={s.placesPhotos}>
        <AnimatePresence initial={false}>
          <motion.div key={place.name} className={s.placesPhoto} initial={{ clipPath: reduced ? "inset(0)" : "inset(0 100% 0 0)" }} animate={{ clipPath: "inset(0 0% 0 0)" }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .75, ease: [.76, 0, .24, 1] }}>
            <motion.div className={s.placesPhotoInner} initial={{ scale: reduced ? 1 : 1.12 }} animate={{ scale: 1 }} transition={{ duration: reduced ? 0 : 1.2, ease: [.22, 1, .36, 1] }}><Image src={`/images/helena-duarte/${place.image}`} alt={place.alt} fill sizes="(min-width: 1760px) 1760px, 100vw" /></motion.div>
          </motion.div>
        </AnimatePresence>

      </div>
      <span className={s.placesPhotoNote}>Imagem ilustrativa gerada por IA</span><div className={s.placesSelector}>

        <div className={s.placesOptions} role="group" aria-label="Explore os bairros de Curitiba">{places.map((item, index) => <button type="button" key={item.name} aria-pressed={active === index} aria-controls="helena-place-detail" onClick={() => setActive(index)}>
          <span>{item.name}</span>
          {active === index && <motion.i layoutId="helena-place-indicator" transition={{ duration: reduced ? 0 : .45, ease: [.22, 1, .36, 1] }} />}
        </button>)}</div>
        <div id="helena-place-detail" className={s.placesDetail} aria-live="polite"><AnimatePresence mode="wait" initial={false}><motion.div key={place.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .15 }}><h3>{place.name}</h3><p>{place.text}</p>
          <Link href={`#${property.id}`} onNavigate={() => window.dispatchEvent(new CustomEvent("helena:select-property", { detail: property.id }))}>
            {property.name} · {property.status === "Na planta" ? "a partir de " : ""}{money(property.price)} <span aria-hidden="true">↗</span>
          </Link></motion.div></AnimatePresence></div>
      </div>
    </div>
  </section>;
}
