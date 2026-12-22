"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, List, X } from "@phosphor-icons/react/ssr";
import { useRef, useState } from "react";

export function HomeHeader({ catalog = false }: { catalog?: boolean } = {}) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return <header className="studio-header" data-open={open}
    onKeyDown={e => { if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); } }}
    onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
    <Link href={catalog ? "/" : "#inicio"} aria-label="MAGUI.studio — início" onClick={() => setOpen(false)}>
      <Image src="/utils/logo-dark.svg" alt="MAGUI.studio" width={499} height={55} sizes="200px" preload />
    </Link>
    <button ref={toggle} aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open}
      aria-controls="home-nav" onClick={() => setOpen(!open)}>{open ? <X /> : <List />}</button>
    <nav id="home-nav" aria-label="Navegação principal">
      {[["destaques","Destaques"],["projetos","Portfólio"],["solucoes","Soluções"],["processo","Processo"],["faq","Dúvidas"]].map(([id,label]) =>
        <Link href={catalog && id !== "projetos" ? "/#" + id : "#" + id} key={id} onClick={() => setOpen(false)}>{label}</Link>)}
    </nav>
    <Link className="mg-pill" onClick={() => setOpen(false)}
      href={`https://wa.me/5512981847553?text=${encodeURIComponent("Olá! Conheci o portfólio da MAGUI.studio e gostaria de conversar sobre meu projeto.")}`}
      target="_blank" rel="noopener noreferrer">Vamos conversar <ArrowUpRight /></Link>
  </header>;
}
