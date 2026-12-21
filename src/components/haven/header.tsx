"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, X } from "@phosphor-icons/react";
import { havenNav } from "./data";
import { HavenMotionToggle } from "./motion-toggle";

export function HavenHeader() {
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();
  return (
    <header className="hn-header">
      <div className="hn-wrap">
        <Link href="#inicio"><Image src="/images/haven/haven-light.svg" alt="Haven" width={152} height={39} /></Link>
        <nav aria-label="Principal">{havenNav.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}</nav>
        <Link href="#conversar" className="hn-btn hn-glass">Agendar visita <ArrowUpRight /></Link>
        <button className="hn-round hn-menu" aria-haspopup="dialog" aria-controls="hn-drawer" aria-label="Abrir menu"
          onClick={() => { menu.current?.showModal(); menu.current?.scrollTo(0, 0); }}>
          <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden>
            <path d="M3 9h18M7 15h14" />
          </svg>
        </button>
      </div>
      <dialog ref={menu} id="hn-drawer" aria-label="Menu da Haven"
        onClick={event => { if (event.target === event.currentTarget) close(); }}>
        <div className="hn-drawer-body">
          <div className="hn-drawer-top">
            <button className="hn-round" aria-label="Fechar menu" onClick={close}><X /></button>
            <Link href="#inicio" onClick={close} aria-label="Haven, início">
              <Image src="/images/haven/haven-dark.svg" alt="Haven" width={128} height={33} />
            </Link>
          </div>
          <svg className="hn-petals" viewBox="-46 -46 92 92" fill="none" stroke="currentColor" strokeWidth="7.5" strokeLinecap="round" aria-hidden>
            {[0,60,120,180,240,300].map(angle =>
              <path key={angle} transform={`rotate(${angle})`} d="M-5 -12C-26 -49 26 -49 5 -12" />
            )}
          </svg>
          <nav aria-label="Menu móvel">{havenNav.map((item, index) => (
            <Link key={item.href} href={item.href} onClick={close}>
              <span style={{animationDelay: `${70+index*35}ms`}}>{item.label}</span>
            </Link>
          ))}</nav>
          <div className="hn-drawer-actions">
            <Link className="hn-btn" href="#conversar" onClick={close}>Planejar minha visita <ArrowUpRight /></Link>
            <HavenMotionToggle />
          </div>
        </div>
      </dialog>
    </header>
  );
}
