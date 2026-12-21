import Link from "next/link";
import { ScrollTopLink } from "@/components/scroll-top-link";
import { helenaNav, helenaWhatsappHref } from "./data";
import s from "./page.module.css";

export function HelenaFooter() {
  return (
    <footer id="rodape" className={s.footer}>
      <div className={s.footerMain}>
        <div>
          <h2>Vamos marcar<br /><em>uma visita?</em></h2>
          <Link className={s.footerCta} href={helenaWhatsappHref()} target="_blank" rel="noopener noreferrer">
            Falar com Helena <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div>
          <h3>Atendimento</h3>
          <p>Curitiba e região metropolitana</p>
          <p>Visitas com hora marcada</p>
          <Link href="#mensagem">Enviar uma mensagem ↗</Link>
        </div>
        <nav aria-label="Navegação do rodapé">
          <h3>Explore</h3>
          {helenaNav.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        </nav>
      </div>
      <div className={s.signature} aria-hidden="true">
        <span>Helena Duarte</span>
        <span>Helena Duarte</span>
      </div>
      <div className={s.footerBottom}>
        <span>© {new Date().getFullYear()} Helena Duarte</span>
        <span>Oferecido por <Link href="https://magui.studio" target="_blank" rel="noopener noreferrer"><strong>MAGUI.studio</strong></Link></span>
        <ScrollTopLink className={s.backToTop}>Voltar ao topo ↑</ScrollTopLink>
      </div>
    </footer>
  );
}
