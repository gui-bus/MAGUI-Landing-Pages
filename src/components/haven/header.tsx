"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { havenImages, havenNav } from "./data";
import { useScrollHeader } from "../use-scroll-header";
import { HavenMobileMenu } from "./mobile-menu";

export function HavenHeader() {
  const [open, setOpen] = useState(false);
  const [present, setPresent] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const header = useScrollHeader(present);

  useEffect(() => {
    if (!present) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.current?.querySelector<HTMLElement>("button, a")?.focus({ preventScroll: true });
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
      trigger.current?.focus({ preventScroll: true });
      window.dispatchEvent(new Event("haven:menu-closed"));
    };
  }, [present]);

  return (
    <>
      <header {...header} className="hn-header">
        <Link href="#inicio" aria-label="Haven, início" className="hn-logo"><Image src={havenImages.logoBlack} width={1038} height={355} sizes="164px" alt="Haven" /></Link>
        <span className="hn-header-divider" aria-hidden="true">|</span>
        <nav className="hn-nav" aria-label="Navegação principal">{havenNav.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}</nav>
        <Link href="#conversar" className="hn-header-contact"><span>Agendar visita</span><span aria-hidden="true">↗</span></Link>
        <button ref={trigger} type="button" onClick={() => { setPresent(true); setOpen(true); }} className="hn-menu-toggle" aria-label="Abrir menu" aria-expanded={open} aria-controls="haven-mobile-menu"><span /><span /></button>
      </header>
      <HavenMobileMenu open={open} panelRef={panel} onClose={() => setOpen(false)} onExitComplete={() => setPresent(false)} />
    </>
  );
}
