"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import s from "./page.module.css";

const places = [
  { name: "Jardim Botânico", mood: "O verde faz parte de casa.", text: "Para quem quer o verde como parte da paisagem e da rotina.", image: "apartamento.webp", alt: "Ambiente de referência: sala aberta para uma paisagem arborizada" },
  { name: "Cabral", mood: "A cidade, no seu ritmo.", text: "Para quem valoriza uma vida urbana com serviços por perto.", image: "edificio.webp", alt: "Arquitetura de referência: edifício com varandas e jardins" },
  { name: "Santa Felicidade", mood: "Espaço para ficar mais perto.", text: "Para quem procura espaço, encontros e um ritmo mais residencial.", image: "casa.webp", alt: "Ambiente de referência: casa integrada a um jardim" },
];

export function HelenaNeighborhoodsSection() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const place = places[active];
  return <section id="regioes" className={s.placesExperience} aria-labelledby="helena-places-title">
    <div className={s.placesHeading}><p>Curitiba, do seu jeito</p><h2 id="helena-places-title">Não é só onde.{" "}<br />É como viver.</h2><p>O caminho até o trabalho, o café a pé, a luz que entra pela janela. Escolha um bairro e imagine a sua rotina.</p></div>
    <div className={s.placesStage}>
      <div className={s.placesPhotos}>
        <AnimatePresence initial={false}>
          <motion.div key={place.name} className={s.placesPhoto} initial={{ clipPath: reduced ? "inset(0)" : "inset(0 100% 0 0)" }} animate={{ clipPath: "inset(0 0% 0 0)" }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .75, ease: [.76, 0, .24, 1] }}>
            <motion.div className={s.placesPhotoInner} initial={{ scale: reduced ? 1 : 1.12 }} animate={{ scale: 1 }} transition={{ duration: reduced ? 0 : 1.2, ease: [.22, 1, .36, 1] }}><Image src={`/images/helena-duarte/${place.image}`} alt={place.alt} fill sizes="(max-width: 800px) 100vw, 65vw" /></motion.div>
          </motion.div>
        </AnimatePresence>
        <span className={s.placesPhotoNote}>Um olhar sobre as possibilidades · Imagem de referência</span>
      </div>
      <div className={s.placesSelector}>
        <p className={s.placesInvitation}>Qual ritmo combina com você?</p>
        <div className={s.placesOptions} role="group" aria-label="Explore os bairros de Curitiba">{places.map((item, index) => <button type="button" key={item.name} aria-pressed={active === index} aria-controls="helena-place-detail" onClick={() => setActive(index)}>
          <span>{item.name}</span><span className={s.placesPlus} aria-hidden="true">{active === index ? "−" : "+"}</span>
          {active === index && <motion.i layoutId="helena-place-indicator" transition={{ duration: reduced ? 0 : .45, ease: [.22, 1, .36, 1] }} />}
        </button>)}</div>
        <div id="helena-place-detail" className={s.placesDetail} aria-live="polite"><AnimatePresence mode="wait" initial={false}><motion.div key={place.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .15 }}><h3>{place.mood}</h3><p>{place.text}</p><Link href="#contato">Vamos explorar {place.name}<span aria-hidden="true">↗</span></Link></motion.div></AnimatePresence></div>
      </div>
    </div>
  </section>;
}
