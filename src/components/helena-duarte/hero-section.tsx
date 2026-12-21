import Image from "next/image";
import Link from "next/link";
import { SellLink } from "./contact-section";
import s from "./page.module.css";

export function HelenaHeroSection() {
  return (
    <section id="inicio" className={s.hero} aria-labelledby="helena-title">
      <div className={s.heroPhoto}>
        <Image src="/images/helena-duarte/helena-atendimento.webp" alt="Helena Duarte apresentando a planta de uma residência" fill sizes="(min-width: 1760px) 1760px, 100vw" preload />
      </div>
      <div className={s.heroContent}>
        <p>Corretora de imóveis em Curitiba</p>
        <h1 id="helena-title">Helena Duarte</h1>
        <div className={s.heroLinks}>
          <Link href="#imoveis" className={s.button}>Quero comprar <span aria-hidden="true">↓</span></Link>
          <SellLink />
        </div>
      </div>
    </section>
  );
}
