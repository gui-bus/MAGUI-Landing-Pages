"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, X } from "@phosphor-icons/react";
import { auroraNav } from "./data";

export function AuroraHeader() {
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 851px)");
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  return <header className="au-header">
    <div className="au-wrap">
      <Link href="#inicio" aria-label="Aurora, início">
        <svg viewBox="0 0 74 54" width="65" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
          <path d="M13 36a24 24 0 0 1 48 0M19 35a18 18 0 0 1 36 0M25 34a12 12 0 0 1 24 0M31 34a6 6 0 0 1 12 0M1 38q18-6 36 0t36 0M10 44q13-5 27 0t27 0M22 49q7-3 15 0t15 0"/>
        </svg>
      </Link>
      <nav aria-label="Navegação principal">
        {auroraNav.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}
      </nav>
      <Link href="#contato" className="au-btn">Agendar visita <ArrowUpRight /></Link>
      <button className="au-menu" aria-label="Abrir menu" aria-haspopup="dialog" aria-controls="au-mobile"
        onClick={() => menu.current?.showModal()}>
        <svg width="24" height="16" viewBox="0 0 24 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
          <path d="M1 5Q6 2 12 5T23 5M1 12Q6 9 12 12T23 12" />
        </svg>
      </button>
    </div>
    <dialog ref={menu} id="au-mobile" className="au-mobile" aria-label="Menu do Aurora">
      <Image src="/images/aurora/praia.webp" className="au-mobile-sea" alt="" fill sizes="100vw" />
      <div className="au-mobile-head">
        <Link href="#inicio" onClick={close}>
          <Image src="/images/aurora/aurora-luz.svg" width={154} height={23} alt="Aurora, início" />
        </Link>
        <button className="au-menu" aria-label="Fechar menu" onClick={close}><X size={22} /></button>
      </div>
      <nav aria-label="Navegação do Aurora">
        {auroraNav.map(item => <Link key={item.href} href={item.href} onClick={close}>
          {item.label}<ArrowUpRight weight="light" size={24} />
        </Link>)}
      </nav>
      <Link href="#contato" className="au-btn" onClick={close}>Agendar visita <ArrowUpRight /></Link>
    </dialog>
  </header>;
}
