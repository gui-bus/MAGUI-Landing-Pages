"use client";

import { useEffect, useRef } from "react";
import { List, X } from "@phosphor-icons/react/ssr";
import { Logo, Navigation, Order, Photo } from "./ui";

export function Header() {
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 961px)");
    const dialog = menu.current;
    function reset() {
      if (desktop.matches) dialog?.close();
    }
    desktop.addEventListener("change", reset);
    return () => desktop.removeEventListener("change", reset);
  }, []);
  return <header>
    <Logo /><Navigation /><Order />
    <button aria-label="Abrir menu" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}><List /></button>
    <dialog ref={menu} aria-label="Menu Bites">
      <div className="bt-bar"><Order /><button aria-label="Fechar menu" onClick={close}><X /></button></div>
      <Navigation close={close} />
      <Photo name="molho" alt="" />
    </dialog>
  </header>;
}
