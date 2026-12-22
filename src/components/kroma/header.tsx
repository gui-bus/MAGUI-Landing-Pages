"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowUpRight, List, X } from "@phosphor-icons/react";
import { Brand } from "./brand";
import { nav } from "./data";

export function KromaHeader() {
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();
  useEffect(() => {
    const desktop = matchMedia("(min-width: 961px)");
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);
  const links = nav.map(([label, href]) => <Link key={href} href={href} onClick={close}>{label}</Link>);
  return <header className="kr-header kr-wrap">
    <Brand />
    <nav aria-label="Principal">{links}</nav>
    <Link className="kr-btn" href="#contato">Pedir proposta <ArrowUpRight /></Link>
    <button aria-haspopup="dialog" aria-label="Abrir menu" onClick={() => menu.current?.showModal()}><List /></button>
    <dialog ref={menu} aria-label="Menu da KROMA" onClick={e => { if (e.target === e.currentTarget) close(); }}>
      <div>
        <button aria-label="Fechar menu" onClick={close}><X /></button>
        <div onClick={close}><Brand dark /></div>
        <nav aria-label="Menu móvel">{links}</nav>
        <Link className="kr-btn" href="#contato" onClick={close}>Pedir proposta <ArrowUpRight /></Link>
      </div>
    </dialog>
  </header>;
}
