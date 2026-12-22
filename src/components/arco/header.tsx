"use client";

import { ArrowUpRight, CalendarBlank, Clock, List, X, WhatsappLogo } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { useScrollHeader } from "../use-scroll-header";
import { arcoImages, arcoNav, whatsapp } from "./data";

export function ArcoHeader() {
  const [open, setOpen] = useState(false);
  const scroll = useScrollHeader(open);
  const button = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);
  return (
    <header className="arc-nav" {...scroll} data-open={open}
      onKeyDown={event => { if (event.key === "Escape") { close(); button.current?.focus(); } }}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) close(); }}>
      <Link href="#inicio" aria-label="ARCO Odontologia, início" onClick={close}>
        <Image src={arcoImages.logoWhite} alt="ARCO" width={848} height={207} sizes="180px" loading="eager" />
      </Link>
      <button ref={button} aria-expanded={open} aria-label={open ? "Fechar menu" : "Abrir menu"}
        aria-controls="arc-links" onClick={() => setOpen(!open)}>
        {open ? <X size={26} /> : <List size={26} />}
      </button>
      <nav aria-label="Navegação principal" id="arc-links">
        <Link href="#clinica" className="arc-menu-photo" onClick={close}>
          <Image src={arcoImages.clinicRoom} fill alt="" sizes="(max-width:940px) 90vw, 1px" />
          <span>Conheça <em>a clínica.</em></span><ArrowUpRight />
        </Link>
        {arcoNav.map(({label,href}, i) => (
          <Link key={href} href={href} onClick={close} style={{ animationDelay: `${i*36}ms` }}>
            {label}<ArrowUpRight />
          </Link>
        ))}
        <span className="arc-menu-hours"><Clock /> Segunda a sexta, das 8h às 19h</span>
        <Link href="#agendar" onClick={close}><CalendarBlank />Agendar avaliação</Link>
      </nav>
      <Link className="arc-talk" href={whatsapp()} target="_blank" rel="noreferrer" aria-label="Falar pelo WhatsApp" onClick={close}>
        <WhatsappLogo size={21} /><span>Fale conosco</span>
      </Link>
    </header>
  );
}
