"use client";

import { ArrowUpRight, WhatsappLogo } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { useScrollHeader } from "../use-scroll-header";
import { contact, powervetImages, powervetNav } from "./data";

const sections = [
  { title: "Conheça", links: powervetNav.slice(0, 4) },
  {
    title: "Para tutores",
    links: [
      { label: "Caderno do tutor", href: "#caderno" },
      { label: "Primeira visita", href: "#primeira-visita" },
      ...powervetNav.slice(4),
      { label: "Retorno", href: "#retorno" },
    ],
  },
];

export function PowervetHeader() {
  const [open, toggle] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const scroll = useScrollHeader(open);
  const close = () => toggle(false);
  return (
    <header className="pvt-header" {...scroll} data-menu={open}
      onKeyDown={event => { if (event.key === "Escape") { close(); trigger.current?.focus(); } }}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) close(); }}>
      <button ref={trigger} aria-expanded={open} aria-controls="pvt-menu" aria-label={open ? "Fechar menu" : "Abrir menu"}
        onClick={() => toggle(!open)}>
        <i aria-hidden="true" /><span>{open ? "Fechar" : "Menu"}</span>
      </button>
      <nav id="pvt-menu" aria-label="Navegação principal" hidden={!open}>
        {sections.map(({ title, links }) => (
          <div key={title} className="pvt-menu-group">
            <b>{title}</b>
            {links.map((item, index) => (
              <Link key={item.href} href={item.href} onClick={close} style={{ animationDelay: `${index * 30}ms` }}>
                {item.label}
              </Link>
            ))}
          </div>
        ))}
        <Link className="pvt-menu-book" href="#agendar" onClick={close}>
          Agendar consulta <ArrowUpRight size={19} />
        </Link>
        <Image className="pvt-menu-forest" src={powervetImages.forest} alt="" width={1983} height={793} sizes="850px" />
        <Image src="/images/powervet/folhas.webp" alt="" width={1254} height={1254} sizes="250px" />
      </nav>
      <Link href="#inicio" onClick={close}>
        <Image src={powervetImages.logoLight} alt="POWERVET" width={1533} height={206}
          sizes="(max-width:760px) 150px, 240px" className="pvt-logo" loading="eager" />
      </Link>
      <Link className="pvt-whats" aria-label="Fale pelo WhatsApp" href={contact()} target="_blank" rel="noopener noreferrer" onClick={close}>
        <WhatsappLogo size={26} /><span>Fale conosco</span>
      </Link>
    </header>
  );
}
