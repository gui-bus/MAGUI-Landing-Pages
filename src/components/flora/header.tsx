"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, MapPin, List, X } from "@phosphor-icons/react/ssr";
import { useRef } from "react";
import { links } from "./data";

const mobileLinks = [
  ["loja", "Setores", "garden"],
  ["luz", "Guia de plantas", "monstera"],
  ["sementes", "Sementes", "girassol"],
  ["ferramentas", "Ferramentas", "ferramentas"],
  ["servicos", "Serviços", "plantio"],
  ["passeio", "Passeio", "viveiro"],
];

export function FloraHeader() {
  const menu = useRef<HTMLElement>(null);
  return (
    <header className="fg-head">
      <Link href="#inicio" className="fg-brand"><Image src="/images/flora/logo-white.webp" width={903} height={349} alt="Flora" loading="eager" /></Link>
      <nav aria-label="Principal">{links.map(([id,name]) => <Link key={id} href={`#${id}`}>{name}</Link>)}</nav>
      <Link className="fg-local" href="#visita"><MapPin /> Como chegar</Link>
      <button popoverTarget="fg-navigation" aria-label="Abrir menu"><List /></button>
      <nav ref={menu} id="fg-navigation" popover="auto" aria-label="Menu móvel">
        <Image fill sizes="100vw" src="/images/flora/folha.webp" alt="" />
        <div><Image src="/images/flora/logo-white.webp" width={903} height={349} alt="Flora" />
          <button popoverTarget="fg-navigation" aria-label="Fechar menu"><X /></button>
        </div>
        {mobileLinks.map(([id,name,photo]) => (
          <Link key={id} href={`#${id}`} onClick={() => menu.current?.hidePopover()}>
            <Image src={`/images/flora/${photo}.webp`} width={88} height={66} alt="" />
            {name}<ArrowDownRight />
          </Link>
        ))}
        <Link className="fg-action" href="#visita" onClick={() => menu.current?.hidePopover()}>
          <MapPin /> Endereço e horários
        </Link>
      </nav>
    </header>
  );
}
