"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowUpRight, Calculator, Drop, Question, X } from "@phosphor-icons/react";
import { flowNav } from "./data";
import { FlowLogo } from "./ui";

export function FlowHeader() {
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();
  useEffect(() => {
    const desktop = matchMedia("(min-width: 1001px)");
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);
  const links = flowNav.map(([name, href]) => <Link key={href} href={href}>{name}</Link>);
  return <header className="fl-head fl-wrap">
    <FlowLogo />
    <nav aria-label="Principal">{links}</nav>
    <Link className="fl-btn" href="#contato">Falar com a FLOW <ArrowUpRight /></Link>
    <button aria-label="Abrir menu" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}>
      <svg viewBox="0 0 32 20" width="29" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
        <path d="M1 6Q9 1 16 5T31 4M1 15Q9 10 16 14T31 13" />
      </svg>
    </button>
    <dialog ref={menu} aria-label="Menu da FLOW" onClick={e => {
      if (e.target === e.currentTarget || (e.target as Element).closest("a")) close();
    }}>
      <Image src="/images/flow/anemone.webp" alt="" fill sizes="100vw" />
      <div className="fl-menu">
        <div className="fl-menu-top">
          <button aria-label="Fechar menu" onClick={close}><X /></button>
          <FlowLogo />
        </div>
        <nav aria-label="Menu móvel">
          {flowNav.map(([name, href]) => <Link key={href} href={href}>
            {name}<ArrowUpRight aria-hidden />
          </Link>)}
        </nav>
        <nav aria-label="Recursos">
          <Link href="#volume"><Calculator />Calculadora</Link>
          <Link href="#cuidados"><Drop />Cuidados</Link>
          <Link href="#duvidas"><Question />Dúvidas</Link>
        </nav>
        <Link className="fl-btn" href="#contato">Falar com a FLOW <ArrowUpRight /></Link>
      </div>
    </dialog>
  </header>;
}
