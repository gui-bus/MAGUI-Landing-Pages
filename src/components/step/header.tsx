"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { ArrowUpRight, List, X } from "@phosphor-icons/react";
import { stepNav } from "./data";

export function StepHeader() {
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();
  useEffect(() => {
    const desktop = matchMedia("(min-width: 901px)");
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);
  const links = stepNav.map(({ href, label }) => (
    <Link href={href} key={href} onClick={close}>{label}</Link>
  ));
  return (
    <header className="st-head st-width">
      <Link href="#inicio"><Image src="/images/step/step-light.svg" alt="STEP" width={116} height={33} /></Link>
      <nav aria-label="Principal">{links}</nav>
      <Link href="#contato" className="st-btn">Fale com a STEP <ArrowUpRight /></Link>
      <button aria-label="Abrir menu" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}><List /></button>
      <dialog ref={menu} aria-label="Navegação" onClick={e => { if (e.target === e.currentTarget) close(); }}>
        <div>
          <button aria-label="Fechar menu" onClick={close}><X /></button>
          <Image src="/images/step/step-dark.svg" alt="STEP" width={108} height={30} />
          <nav aria-label="Seções">{links}</nav>
          <Link href="#contato" onClick={close} className="st-btn">Fale com a STEP <ArrowUpRight /></Link>
        </div>
      </dialog>
    </header>
  );
}
