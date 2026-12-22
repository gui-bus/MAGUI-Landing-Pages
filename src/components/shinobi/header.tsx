"use client";

import { List, Tote, X } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useScrollHeader } from "../use-scroll-header";
import { shinobiBrand, shinobiNav } from "./data";

export function ShinobiHeader({ count, open }: { count: number; open: () => void }) {
  const [menu, toggle] = useState(false);
  const scrollHeader = useScrollHeader(menu);
  return (
    <header className="sn-mast" {...scrollHeader} onKeyDown={event => {
      if (event.key === "Escape") toggle(false);
    }}>
      <Link href="#inicio" onClick={() => toggle(false)}>
        <Image src={shinobiBrand.logo} width={847} height={400} alt="Shinobi" className="sn-mark" />
      </Link>
      <button aria-expanded={menu} className="sn-toggle" aria-controls="sn-navigation"
        aria-label={menu ? "Fechar menu" : "Abrir menu"} onClick={() => toggle(!menu)}>
        {menu ? <X size={26} /> : <List size={26} />}
      </button>
      <nav id="sn-navigation" data-open={menu}>
        {shinobiNav.map(({ label, href }) => (
          <Link key={href} href={href} onClick={() => toggle(false)}>{label}</Link>
        ))}
      </nav>
      <button className="sn-bag" onClick={() => { toggle(false); open(); }}>
        <Tote size={22} weight="bold" /> Meu pedido <b>{count}</b>
      </button>
    </header>
  );
}
