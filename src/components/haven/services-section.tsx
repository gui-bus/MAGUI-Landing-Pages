"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus } from "@phosphor-icons/react";

const services = [
  { name: "Crianças", photo: "pente", alt: "Profissional apresenta o pente a um menino", text: "Antes do primeiro corte, a criança pode explorar o pente e a capa com alguém de confiança por perto. Se preferir, a primeira visita termina por aí." },
  { name: "Adolescentes", photo: "referencia", alt: "Adolescente mostra uma referência de corte no celular", text: "Uma foto no celular pode explicar melhor o corte que você quer. Conversamos diretamente com você sobre estilo, comprimento e como cuidar do cabelo em casa." },
  { name: "Adultos", photo: "barba", alt: "Cliente sentado na cadeira da barbearia", text: "Para cortar o cabelo ou aparar a barba, combinamos os materiais e a sequência. Você pode pedir menos conversa ou um aviso antes de cada toque." },
];

export function HavenServicesSection() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <section id="atendimentos" className="hn-services hn-wrap">
      <h2>Atendimento em cada fase</h2>
      <div>
        {services.map(({ name, photo, alt, text }, i) => (
          <button key={name} aria-expanded={active === i} aria-controls={photo}
            onClick={() => setActive(active === i ? null : i)}>
            <Image src={`/images/haven/${photo}.webp`} fill sizes="(max-width:760px) 92vw, 31vw" alt={alt} />
            <span className="hn-caption">
              <span>{name}<Plus /></span>
              <span className="hn-detail" id={photo} aria-hidden={active !== i}><span>{text}</span></span>
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
