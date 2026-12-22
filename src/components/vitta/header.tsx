"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { images, links, nav } from "./data";
import { useScrollHeader } from "../use-scroll-header";

export function VittaHeader() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const scrollHeader = useScrollHeader(open);

  useEffect(() => {
    if (!open) return;
    const opener = trigger.current;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = panel.current?.querySelector<HTMLElement>("button, a");
    first?.focus();
    const keydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key !== "Tab") return;
      const elements = panel.current?.querySelectorAll<HTMLElement>("button, a[href]");
      if (!elements?.length) return;
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", keydown);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", keydown);
      opener?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <>
      <header {...scrollHeader} className="vv-header">
        <Link href="#inicio" aria-label="VITTA, início" className="vv-logo">
          <Image src={images.logoDark} width={240} height={92} alt="VITTA — Saúde da pele" />
        </Link>
        <nav className="vv-desktop-nav" aria-label="Navegação principal">{nav.filter(item => item.href !== "#agenda").map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}</nav>
        <Link className="vv-header-book" href={links.whatsapp} target="_blank" rel="noreferrer">Agendar avaliação</Link>
        <button ref={trigger} className="vv-menu-toggle" onClick={() => setOpen(true)} aria-label="Abrir menu" aria-expanded={open} aria-controls="vv-mobile-menu"><span /><span /></button>
      </header>
      {open && createPortal(
        <div id="vv-mobile-menu" className="vv-mobile-menu" ref={panel} role="dialog" aria-modal="true" aria-label="Menu VITTA">
          <div className="vv-mobile-top"><span>VITTA</span><button onClick={() => setOpen(false)} aria-label="Fechar menu">Fechar ×</button></div>
          <nav aria-label="Navegação móvel">{nav.map(item => <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</Link>)}</nav>
          <Link className="vv-button" href={links.whatsapp} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>Agendar minha avaliação</Link>
          <p>Sua pele muda. O cuidado acompanha.</p>
        </div>, document.body
      )}
    </>
  );
}
