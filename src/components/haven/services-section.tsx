"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { havenImages } from "./data";
import { useHavenReducedMotion } from "./motion-preference";

const services = [
  { label: "Crianças", subtitle: "Descobertas que criam confiança", title: "O primeiro corte começa com um encontro.", text: "Conhecer a capa, tocar o pente, combinar uma pausa. Cada descoberta ajuda a construir confiança, com espaço para a criança e para quem acompanha.", note: "Cortes infantis e familiarização", photo: havenImages.children, alt: "Profissional apresenta a capa de corte para uma criança explorar o tecido" },
  { label: "Adolescentes", subtitle: "Personalidade em cada escolha", title: "O estilo é seu. A escolha também.", text: "Um espaço para conversar sobre cabelo, preferências e limites. A pessoa que será atendida participa das decisões e encontra um cuidado que acompanha sua autonomia.", note: "Cabelo, identidade e autonomia", photo: havenImages.teens, alt: "Adolescente conversa com profissional sobre suas preferências de corte" },
  { label: "Adultos", subtitle: "Uma pausa para cuidar de você", title: "Seu cabelo. Sua presença. Seu momento.", text: "Cortes e cuidados de barbearia com atenção à comunicação, ao toque e à experiência que funciona para você. Sem fórmulas prontas para o seu jeito de ser.", note: "Cortes e cuidados de barbearia", photo: havenImages.adults, alt: "Cliente adulto recebe um corte de cabelo em um atendimento tranquilo" },
];

export function HavenServicesSection() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduced = useHavenReducedMotion();
  const service = services[active];
  function choose(index: number) { setActive(index); tabs.current[index]?.focus({ preventScroll: true }); }
  return (
    <section id="atendimentos" className="hn-services hn-section">
      <div className="hn-services-heading"><div><p className="hn-eyebrow">Cuidado em diferentes fases da vida</p><h2 data-hn-heading>Único, como<br /><em>quem senta aqui.</em></h2></div><p>Cabelo, estilo e autonomia.<br />O atendimento se adapta à pessoa.<br />E nunca o contrário.</p></div>
      <div className="hn-service-tabs" role="tablist" aria-label="Conhecer os atendimentos">{services.map((item, index) => <button key={item.label} ref={node => { tabs.current[index] = node; }} id={"haven-service-tab-" + index} role="tab" aria-selected={active === index} aria-controls="haven-service-panel" tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)} onKeyDown={event => { let next: number | undefined; if (event.key === "ArrowRight") next = (index + 1) % services.length; if (event.key === "ArrowLeft") next = (index + services.length - 1) % services.length; if (event.key === "Home") next = 0; if (event.key === "End") next = services.length - 1; if (next !== undefined) { event.preventDefault(); choose(next); } }}><span>{item.label}</span><span aria-hidden="true">↗</span></button>)}</div>
      <div id="haven-service-panel" role="tabpanel" aria-labelledby={"haven-service-tab-" + active} tabIndex={0} className="hn-service-panel">
        <AnimatePresence mode="wait" initial={false}><motion.div key={active} className="hn-service-scene" initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .25 }}>
          <figure className="hn-service-photo"><Image src={service.photo} fill sizes="(max-width: 800px) 90vw, (max-width: 1760px) 58vw, 1020px" alt={service.alt} className="hn-photo" /><figcaption>{service.note}</figcaption></figure>
          <motion.div className="hn-service-copy" initial={reduced ? false : { y: 18 }} animate={{ y: 0 }} transition={{ duration: reduced ? 0 : .5, ease: [.22,1,.36,1] }}><p className="hn-eyebrow">{service.subtitle}</p><h3>{service.title}</h3><p>{service.text}</p><Link href="#conversar" className="hn-text-link">Planejar meu atendimento <span aria-hidden="true">↗</span></Link></motion.div>
        </motion.div></AnimatePresence>
      </div>
    </section>
  );
}
