"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, InstagramLogo, LinkedinLogo, WhatsappLogo, X } from "@phosphor-icons/react/ssr";
import { useEffect, useRef } from "react";

const sections = [
  ["destaques", "Destaques"], ["projetos", "Portfólio"], ["solucoes", "Soluções"],
  ["processo", "Processo"], ["faq", "Dúvidas"],
];
const contact = `https://wa.me/5512981847553?text=${encodeURIComponent("Olá! Conheci o portfólio da MAGUI.studio e gostaria de conversar sobre meu projeto.")}`;

export function HomeHeader({ catalog = false }: { catalog?: boolean } = {}) {
  const menu = useRef<HTMLDialogElement>(null);
  const home = catalog ? "/" : "#inicio";
  const href = (id: string) => catalog && id !== "projetos" ? "/#" + id : "#" + id;
  const close = () => menu.current?.close();

  useEffect(() => {
    const desktop = matchMedia("(min-width: 761px)");
    const onResize = () => { if (desktop.matches) menu.current?.close(); };
    desktop.addEventListener("change", onResize);
    return () => desktop.removeEventListener("change", onResize);
  }, []);

  return <header className="studio-header">
    <Link href={home} aria-label="MAGUI.studio — início">
      <Image src="/utils/logo-dark.svg" alt="MAGUI.studio" width={499} height={55} sizes="200px" preload />
    </Link>
    <nav aria-label="Navegação principal">
      {sections.map(([id,label]) => <Link href={href(id)} key={id}>{label}</Link>)}
    </nav>
    <Link className="mg-pill" href={contact} target="_blank" rel="noopener noreferrer">
      Vamos conversar <ArrowUpRight />
    </Link>
    <button type="button" className="studio-trigger" aria-label="Abrir menu" aria-haspopup="dialog"
      aria-controls="studio-menu" onClick={() => menu.current?.showModal()}>
      <span /><span />
    </button>
    <dialog id="studio-menu" ref={menu} aria-label="Menu principal">
      <div className="studio-menu-art" aria-hidden="true">
        <Image src="/utils/home-projects/processo.webp" alt="" fill sizes="100vw" />
      </div>
      <div className="studio-menu-bar">
        <Link href={home} aria-label="MAGUI.studio — início" onClick={close}>
          <Image src="/utils/logo.svg" alt="MAGUI.studio" width={499} height={55} sizes="160px" />
        </Link>
        <button type="button" aria-label="Fechar menu" onClick={close}><X /></button>
      </div>
      <nav aria-label="Navegação principal">
        {sections.map(([id,label], i) =>
          <Link key={id} href={href(id)} onClick={close}>
            <small aria-hidden="true">0{i+1}</small>
            {label}
            <ArrowDownRight aria-hidden="true" />
          </Link>)}
      </nav>
      <div className="studio-menu-contact">
        <Link href={contact} target="_blank" rel="noopener noreferrer" onClick={close}>
          <WhatsappLogo /> Vamos conversar <ArrowUpRight />
        </Link>
        <div>
          <Link href="mailto:contato@magui.studio" onClick={close}>contato@magui.studio</Link>
          <Link href="https://www.instagram.com/_magui.studio" target="_blank" rel="noopener noreferrer" aria-label="Instagram" onClick={close}><InstagramLogo /></Link>
          <Link href="https://www.linkedin.com/company/magui-studio" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" onClick={close}><LinkedinLogo /></Link>
        </div>
      </div>
    </dialog>
  </header>;
}
