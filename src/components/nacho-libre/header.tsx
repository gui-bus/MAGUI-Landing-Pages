"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowDownRight, List, X } from "@phosphor-icons/react/ssr";
import { useEffect, useRef, useState } from "react";
import { MavelliLink } from "./mavelli-link";
import { assets } from "./data";

const links = [["menu", "Cardápio"], ["duelo", "Duelo"], ["rodizio", "Rodízio"], ["casa", "A casa"], ["visite", "Como chegar"]];

export function NachoHeader() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 1141px)");
    const close = () => setOpen(false);
    const closeOutside = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) close();
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    desktop.addEventListener("change", close);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <div className="nl-head-slot">
    <header ref={header} className="nl-head" onKeyDown={event => {
      if (open && event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <Link href="#inicio" aria-label="Nacho Libre, início" onClick={() => setOpen(false)}>
        <Image src={assets + "logo-black.webp"} width={1095} height={858} loading="eager" alt="Nacho Libre" />
      </Link>
      <nav aria-label="Navegação principal">
        {links.map(([id, label]) => <Link key={id} href={`#${id}`}>{label}</Link>)}
      </nav>
      <MavelliLink />
      <button ref={toggle} className="nl-toggle" aria-label={open ? "Fechar menu" : "Abrir menu"}
        aria-expanded={open} aria-controls="nl-cartaz" onClick={() => {
          const bar = header.current;
          if (!open && bar) bar.parentElement?.style.setProperty("--bar-height", `${bar.offsetHeight}px`);
          setOpen(!open);
        }}>
        {open ? <X weight="bold" /> : <List weight="bold" />}
      </button>
      <div id="nl-cartaz" hidden={!open}>
        {open && <>
          <Image src={assets + "salto.webp"} width={1300} height={433} alt="" loading="eager" />
          <nav aria-label="Navegação móvel">
            {links.map(([id, label], index) => (
              <Link key={id} href={`#${id}`} onClick={event => {
                setOpen(false);
                if (window.location.hash === event.currentTarget.hash) {
                  event.preventDefault();
                  requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
                }
              }}>
                <span aria-hidden="true">0{index + 1}</span>{label}<ArrowDownRight weight="bold" />
              </Link>
            ))}
          </nav>
          <div className="nl-bill">★ Todos os dias, das 12h às 23h ★</div>
        </>}
      </div>
    </header>
    </div>
  );
}
