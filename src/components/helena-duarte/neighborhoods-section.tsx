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
  const [{ active, previous }, setPlace] = useState({ active: 0, previous: 0 });
  const direction = Math.sign(active - previous);
  const reduced = useReducedMotion();
  const reveal = direction > 0 ? "inset(0 0% 0 100%)" : "inset(0 100% 0 0%)";
  const full = "inset(0 0% 0 0%)";
  const place = places[active];
  const property = properties.find(item => item.neighborhood === place.name)!;
  return <section id="regioes" className={s.placesExperience} aria-labelledby="helena-places-title">
      <div className={s.placesPhotos}>
        {places.map((district, index) => (
          <motion.div
            key={district.name}
            className={s.placesPhoto}
            aria-hidden={index !== active}
            style={{ zIndex: index === active ? 2 : index === previous ? 1 : 0 }}
            initial={false}
            animate={{ clipPath: index === active && !reduced ? [reveal, full] : full }}
            transition={{ duration: reduced ? 0 : .62, ease: [.76, 0, .24, 1] }}
          >
            <motion.div
              className={s.placesPhotoInner}
              initial={false}
              animate={index === active && !reduced
                ? { scale: [1.09, 1], x: [`${direction * 4}%`, "0%"] }
                : { scale: 1, x: "0%" }}
              transition={{ duration: reduced ? 0 : .95, ease: [.22, 1, .36, 1] }}
            >
              <Image src={`/images/helena-duarte/${district.image}`} alt={district.alt} fill sizes="(min-width: 1760px) 1760px, 100vw" />
            </motion.div>
          </motion.div>
        ))}
      </div>
      <div>
        <h2 id="helena-places-title">Onde morar em Curitiba?</h2>
        <div className={s.placesOptions} role="group" aria-label="Explore os bairros de Curitiba">{places.map((item, index) => <button type="button" key={item.name} aria-pressed={active === index} aria-controls="helena-place-detail" onClick={() => index !== active && setPlace({ active: index, previous: active })}>
          <span>{item.name}</span>
        </button>)}</div>
      </div>
        <div id="helena-place-detail" className={s.placesDetail} aria-live="polite"><AnimatePresence mode="wait" initial={false}><motion.div key={place.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .15 }}><h3>{place.name}</h3><p>{place.text}</p>
          <Link href={`#${property.id}`} onNavigate={() => window.dispatchEvent(new CustomEvent("helena:select-property", { detail: property.id }))}>
            {property.name} · {property.status === "Na planta" ? "a partir de " : ""}{money(property.price)} <span aria-hidden="true">↗</span>
          </Link></motion.div></AnimatePresence></div>
  </section>;
}
