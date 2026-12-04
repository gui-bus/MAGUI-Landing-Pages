"use client";

import { useRef, useState } from "react";
import { useScrollHeader } from "../use-scroll-header";
import Image from "next/image";
import Link from "next/link";
import { auroraNav } from "./data";

export function AuroraHeader() {
  const menu = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const scrollHeader = useScrollHeader(open);
  return <header className="aurora-header" {...scrollHeader}>
    <Link href="#aurora-inicio" aria-label="Aurora, início" className="aurora-brand">
      <Image src="/images/aurora/logo-light-a0c7b2b1dc.svg" alt="Aurora" width={286} height={75} preload />
    </Link>
    <nav className="aurora-desktop-nav" aria-label="Navegação principal">
      {auroraNav.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}
    </nav>
    <Link href="#contato" className="aurora-button aurora-button-outline aurora-header-cta">Conheça o projeto</Link>
    <button className="aurora-menu-toggle" aria-label="Abrir menu de navegação" aria-haspopup="dialog" aria-expanded={open} onClick={() => { setOpen(true); menu.current?.showModal(); }}>
      <span /><span />
    </button>
    <dialog ref={menu} className="aurora-mobile-menu" aria-labelledby="aurora-menu-title" onClose={() => setOpen(false)} onClick={event => { if (event.target === event.currentTarget) menu.current?.close(); }}>
      <div className="aurora-menu-content">
        <div className="aurora-menu-top"><h2 id="aurora-menu-title">Explore o Aurora</h2><button aria-label="Fechar menu" onClick={() => menu.current?.close()}>Fechar <span aria-hidden="true">×</span></button></div>
        <nav aria-label="Navegação mobile">
          {auroraNav.map(item => <Link key={item.href} href={item.href} onClick={() => menu.current?.close()}>{item.label}</Link>)}
          <Link href="#galeria" onClick={() => menu.current?.close()}>Galeria</Link>
        </nav>
        <Link href="#contato" className="aurora-button" onClick={() => menu.current?.close()}>Conheça o projeto</Link>
        <p>Um novo jeito de habitar o litoral.</p>
      </div>
    </dialog>
  </header>;
}
