import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, MapPin } from "@phosphor-icons/react/dist/ssr";
import { CaioNumbersSection } from "./numbers-section";
import s from "./page.module.css";

export function CaioHeroSection() {
  return <>
    <section className={s.hero} aria-labelledby="caio-title">
      <div className={s.intro}>
        <p className={s.location}><MapPin size={18} weight="fill" /> São Paulo e região</p>
        <h1 id="caio-title">Seu primeiro<br />
          <span>apê<svg aria-hidden="true" viewBox="0 0 210 24"><path d="M4 19Q92 -2 204 9Q118 8 42 21" /></svg></span> em SP.
        </h1>
        <p className={s.lead}>Sou Caio Nunes, corretor de imóveis. Ajudo você a entender o financiamento e encontrar um apê que caiba no seu orçamento.</p>
        <div className={s.actions}>
          <Link href="#imoveis" className={s.button}>Explorar imóveis <ArrowDownRight size={20} /></Link>
          <Link href="#seu-plano" className={s.link}>Montar meu plano <ArrowUpRight size={18} /></Link>
        </div>
      </div>
      <div className={s.frame}>
        <div className={s.portrait}>
          <Image src="/images/caio-nunes/caio-varanda.webp" alt="Caio Nunes em uma varanda em São Paulo" fill preload sizes="(max-width: 760px) 95vw, 48vw" />
        </div>
        <Link className={s.stamp} href="#sobre" aria-label="Conheça o Caio">
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <defs><path id="caio-seal" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1 -88 0"/></defs>
            <text><textPath href="#caio-seal" textLength="275">DO PRIMEIRO PAPO • ATÉ AS CHAVES • </textPath></text>
          </svg>
          <Image src="/images/caio-nunes/symbol.svg" alt="" width={56} height={56} />
        </Link>
      </div>
    </section>
    <CaioNumbersSection />
  </>;
}
