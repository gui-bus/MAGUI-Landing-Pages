"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { images, links, protocols } from "./data";

const photos = [
  { src: images.sensitive, alt: "Cuidado delicado com compressa limpa sobre a pele sensível" },
  { src: images.heroSecondary, alt: "Cuidado facial com aplicação delicada de um produto hidratante" },
  { src: images.firmness, alt: "Aplicação de uma tecnologia facial não invasiva na região da mandíbula" },
  { src: images.tone, alt: "Observação individual da pele com uma lente de avaliação" },
  { src: images.expression, alt: "Retrato editorial com expressão natural e linhas de sorriso preservadas" },
];

export function VittaProtocolSelector() {
  const [active, setActive] = useState(0);
  const reducedMotion = useReducedMotion();
  const protocol = protocols[active];
  const photo = photos[active];
  const whatsapp = new URL(links.whatsapp);
  whatsapp.searchParams.set("text", `Olá, VITTA. Quero agendar uma avaliação e saber mais sobre ${protocol.title}.`);

  return (
    <div className="vv-protocol-browser">
      <div className="vv-protocol-options" role="group" aria-label="Escolha um cuidado">
        {protocols.map((item, index) => (
          <button
            key={item.title}
            type="button"
            aria-pressed={active === index}
            aria-controls="vv-protocol-content"
            onClick={() => setActive(index)}
            className={active === index ? "is-selected" : ""}
          >
            <span>{item.title}</span>
            <span className="vv-option-dot" aria-hidden="true">{active === index ? "−" : "+"}</span>
          </button>
        ))}
        <p>O plano começa na avaliação.<br />A indicação respeita a sua pele.</p>
      </div>
      <div className="vv-protocol-preview" id="vv-protocol-content" aria-live="polite" aria-atomic="true">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={protocol.title}
            initial={{ opacity: 0, y: reducedMotion ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reducedMotion ? 0 : -8 }}
            transition={{ duration: reducedMotion ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
            onAnimationComplete={() => window.dispatchEvent(new Event("vitta:layout-change"))}
          >
            <div className="vv-protocol-picture">
              <Image src={photo.src} fill sizes="(max-width: 760px) 90vw, 45vw" alt={photo.alt} className="vv-image" />
              <span className="vv-protocol-category">{protocol.tag}</span>
            </div>
            <div className="vv-protocol-description">
              <h3>{protocol.title}</h3>
              <p>{protocol.text}</p>
              <Link className="vv-text-link" href={whatsapp.toString()} target="_blank" rel="noreferrer">Conversar sobre este cuidado</Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
