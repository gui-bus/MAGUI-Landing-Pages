import Image from "next/image";
import Link from "next/link";
import { ScrollTopLink } from "@/components/scroll-top-link";
import { ArrowUp, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { caioNav, caioWhatsappHref } from "./data";
import s from "./page.module.css";

export function CaioFooter() {
  return <footer className={s.footer} id="rodape">
    <div className={s.sunset}>
      <div>
        <h2>Bora achar<br />seu apê?</h2>
        <p>São Paulo e região metropolitana</p>
        <Link href={caioWhatsappHref()} target="_blank" rel="noopener noreferrer" className={s.button}>
          <WhatsappLogo /> Falar com Caio
        </Link>
      </div>
      <Image src="/images/caio-nunes/bairro.svg" width={820} height={490} alt="" />
    </div>
    <div className={s.end}>
      <Link href="#inicio" aria-label="Caio Nunes, início"><Image src="/images/caio-nunes/logo-light.svg" width={520} height={108} sizes="220px" alt="Caio Nunes" /></Link>
      <nav aria-label="Rodapé">{caioNav.map(item => <Link href={item.href} key={item.href}>{item.label}</Link>)}</nav>
    </div>
    <div className={s.credits}>
      <span>© {new Date().getFullYear()} Caio Nunes</span>
      <span>Oferecido por <Link href="https://magui.studio" target="_blank" rel="noopener noreferrer">MAGUI.studio</Link></span>
      <ScrollTopLink>Voltar ao topo <ArrowUp /></ScrollTopLink>
    </div>
  </footer>;
}
