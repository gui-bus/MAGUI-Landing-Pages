import Image from "next/image";
import { HelenaCredentialsSection } from "./credentials-section";
import s from "./page.module.css";

export function HelenaAboutSection() {
  return (
    <section id="sobre" className={s.personalSection}>
      <span className={s.portraitSeal} aria-hidden="true">HD</span>
      <div className={s.bio}>
        <p className={s.eyebrow}>Sobre mim</p>
        <h2>Há 14 anos, ajudo pessoas a comprar e vender imóveis em Curitiba.</h2>
        <p>Sou Helena Duarte, corretora de imóveis de alto padrão. Eu mesma seleciono os endereços, conduzo as visitas e acompanho cada negociação até a entrega das chaves.</p>
      </div>
      <div className={s.personalPortrait}>
        <div><Image src="/images/helena-duarte/portfolio-portrait-standing.webp" alt="Helena Duarte em seu escritório" fill sizes="28vw" /></div>
        <div><Image src="/images/helena-duarte/helena.webp" alt="Helena durante um atendimento em Curitiba" fill sizes="44vw" /></div>
        <div><Image src="/images/helena-duarte/portfolio-portrait-close.webp" alt="Retrato de Helena Duarte" fill sizes="28vw" /></div>
      </div>
      <HelenaCredentialsSection />
    </section>
  );
}
