"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, ArrowRight } from "@phosphor-icons/react/ssr";

const formats = [
  {
    label: "Divulgar uma oferta", name: "Landing page", photo: "arco/encontro.webp",
    alt: "Retrato da campanha de odontologia da ARCO", brand: "ARCO", href: "/projetos/arco-odontologia",
    copy: "Quem chega por um anúncio quer entender a oferta e saber como começar. Reunimos os benefícios, as dúvidas e o pedido de orçamento em uma página.",
  },
  {
    label: "Apresentar minha empresa", name: "Site institucional", photo: "powervet/arara.webp",
    alt: "Arara da página da clínica POWERVET", brand: "POWERVET", href: "/projetos/powervet",
    copy: "Quando a escolha depende de confiança, vale mostrar quem está por trás do serviço. Organizamos a história, a equipe e as especialidades da sua empresa para facilitar o primeiro contato.",
  },
  {
    label: "Vender produtos", name: "Catálogo digital", photo: "shinobi/ronin.webp",
    alt: "Arte da coleção de energéticos Shinobi", brand: "Shinobi", href: "/projetos/shinobi",
    copy: "Para quem precisa comparar opções, criamos uma vitrine com fotos, detalhes e variações. Seu cliente escolhe os itens e envia o pedido pelo WhatsApp.",
  },
  {
    label: "Divulgar imóveis", name: "Portfólio imobiliário", photo: "helena-duarte/casa.webp",
    alt: "Casa do portfólio de Helena Duarte", brand: "Helena Duarte", href: "/projetos/helena-duarte",
    copy: "Fotos, localização e detalhes de cada imóvel ajudam o comprador a escolher o que visitar. O corretor já recebe a mensagem com o imóvel de interesse.",
  },
  {
    label: "Agendar atendimentos", name: "Página de serviços", photo: "sayeg/consultorio.webp",
    alt: "Consultório do Sayeg Beauty Studio", brand: "Sayeg Beauty Studio", href: "/projetos/sayeg-beauty-studio",
    copy: "Mostre o que cada atendimento inclui e quem vai receber o cliente. Com o serviço escolhido, ele pode pedir um horário diretamente pelo WhatsApp.",
  },
];

export function Solutions() {
  const [selected, setSelected] = useState(0);
  const active = formats[selected];
  return <section id="solucoes" className="mg-solutions" aria-labelledby="solutions-title">
    <h2 id="solutions-title" data-home-reveal>Qual é o seu <em>objetivo?</em></h2>
    <div className="mg-goals">
      <div>{formats.map((format,i) => <button key={format.name} aria-pressed={selected === i}
        onClick={() => setSelected(i)} aria-controls="mg-format">
        <small>0{i+1}</small>{format.label}<ArrowRight /></button>)}
      </div>
      <article id="mg-format" aria-live="polite" key={active.name}>
        <Image src={"/images/"+active.photo} alt={active.alt} fill sizes="(max-width:760px) 90vw, 50vw" />
        <div>
          <h3>{active.name}</h3>
          <p>{active.copy}</p>
          <Link href={active.href}>Ver projeto {active.brand} <ArrowUpRight /></Link>
        </div>
      </article>
    </div>
  </section>;
}
