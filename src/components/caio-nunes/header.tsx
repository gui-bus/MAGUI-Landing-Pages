"use client";

import { useEffect, useRef, useState } from "react";
import { List, X, WhatsappLogo } from "@phosphor-icons/react";
import Link from "next/link";
import Image from "next/image";
import { caioNav, caioWhatsappHref } from "./data";
import s from "./page.module.css";

export function CaioHeader() {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); menu.current?.focus(); }
    };
    const resize = () => { if (window.innerWidth > 940) setOpen(false); };
    window.addEventListener("keydown", close);
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("keydown", close);
      window.removeEventListener("resize", resize);
    };
  }, [open]);

  return <header className={s.header} onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  }}>
    <Link href="#inicio" onClick={() => setOpen(false)} aria-label="Caio Nunes, início">
      <Image className={s.brand} src="/images/caio-nunes/logo-dark.svg" width={520} height={108} alt="Caio Nunes" sizes="128px" />
    </Link>
    <button className={s.menu} type="button" ref={menu} aria-expanded={open} aria-controls="caio-menu"
      aria-label={open ? "Fechar menu" : "Abrir menu"} onClick={() => setOpen(!open)}>
      {open ? <X size={24} /> : <List size={24} />}
    </button>
    <nav id="caio-menu" aria-label="Principal" data-open={open}>
      {caioNav.map(item => <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</Link>)}
    </nav>
    <Link href={caioWhatsappHref()} className={s.button} target="_blank" rel="noopener noreferrer">
      <WhatsappLogo size={20} /> Falar com Caio
    </Link>
  </header>;
}
