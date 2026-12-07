"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, List, X } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const MenuLink = motion.create(Link);

import { powervetImages, powervetNav, powervetWhatsapp } from "./data";

export function PowervetHeader() {
  const [isOpen, setIsOpen] = useState(false);

  const reducedMotion = useReducedMotion();
  const menu = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menu.current?.querySelector<HTMLButtonElement>("button")?.focus();
    const keydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setIsOpen(false); return; }
      if (event.key !== "Tab") return;
      const items = menu.current?.querySelectorAll<HTMLElement>("a[href],button");
      if (!items?.length) return;
      const first = items[0]; const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    const media = window.matchMedia("(min-width: 1024px)");
    const resize = () => { if (media.matches) setIsOpen(false); };
    document.addEventListener("keydown", keydown); media.addEventListener("change", resize);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", keydown); media.removeEventListener("change", resize);
      toggle.current?.focus();
    };
  }, [isOpen]);
  return (
    <header data-pv-header className="absolute inset-x-0 top-0 z-40 px-5 py-5 md:px-10 lg:px-14">
      <div className="flex w-full items-center justify-between gap-5 pb-5 text-white">
        <Link href="#inicio" aria-label="Ir para o início da POWERVET">
          <Image src={powervetImages.logoLight} alt="POWERVET" width={190} height={26} className="h-auto w-40 md:w-47" priority />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {powervetNav.map((item) => (
            <Link key={item.href} href={item.href} className="text-xs font-semibold uppercase tracking-[0.2em] text-white/72 transition-colors duration-300 hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href={powervetWhatsapp}
          target="_blank"
          rel="noreferrer"
          className="pv-action pv-action-outline group hidden items-center gap-2 border border-white/24 px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-all duration-300 lg:inline-flex"
        >
          WhatsApp
          <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>

        <button
          type="button"
          ref={toggle}
          aria-controls="powervet-mobile-menu"
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((current) => !current)}
          className="border border-white/24 p-2.5 text-white transition-colors hover:bg-white hover:text-[#021C00] lg:hidden"
        >
          {isOpen ? <X size={23} /> : <List size={23} />}
        </button>
      </div>

      <AnimatePresence>
      {isOpen && <motion.div ref={menu} id="powervet-mobile-menu" role="dialog" aria-modal="true" aria-label="Menu de navegação"
        initial="closed" animate="open" exit="closed"
        variants={{ closed: { opacity: 0, y: -16, transition: { duration: reducedMotion ? 0 : 0.3 } }, open: { opacity: 1, y: 0, transition: { duration: reducedMotion ? 0 : 0.55, ease: [0.22,1,0.36,1], staggerChildren: 0.065, delayChildren: 0.1 } } }}
        className="fixed inset-0 z-50 overflow-y-auto bg-[#021C00] px-5 py-5 text-white lg:hidden">
        <div className="flex items-center justify-between border-b border-white/16 pb-5">
          <Image src={powervetImages.logoLight} alt="POWERVET" width={180} height={24} className="h-auto w-40" />
          <button type="button" aria-label="Fechar menu" onClick={() => setIsOpen(false)} className="border border-white/24 p-2.5">
            <X size={23} />
          </button>
        </div>
        <nav className="grid pt-14">
          {powervetNav.map((item, index) => (
            <MenuLink variants={{ closed: { opacity: 0, y: 18 }, open: { opacity: 1, y: 0, transition: { duration: reducedMotion ? 0 : 0.55, ease: [0.22,1,0.36,1] } } }} key={item.href} href={item.href} onClick={() => setIsOpen(false)} className="group flex items-center justify-between border-b border-white/14 py-6">
              <span className="text-2xl font-semibold">{item.label}</span>
              <span className="text-xs tracking-[0.2em] text-[#DDD6C8]">0{index + 1}</span>
            </MenuLink>
          ))}
        </nav>
        <Link href={powervetWhatsapp} target="_blank" rel="noreferrer" className="pv-action pv-action-light mt-14 inline-flex w-full items-center justify-center gap-2 bg-[#F4F1EB] px-5 py-4 text-sm font-bold uppercase tracking-[0.16em] text-[#021C00]">
          Falar no WhatsApp <ArrowUpRight size={16} />
        </Link>
      </motion.div>}
      </AnimatePresence>
    </header>
  );
}
