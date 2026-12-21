import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight } from "@phosphor-icons/react/dist/ssr";
import s from "./page.module.css";

export function CaioAboutSection() {
  return <section className={s.about} id="sobre">
    <div className={s.bio}>
      <p className={s.label}>Prazer, Caio Nunes</p>
      <h2>Antes da planta, quero conhecer a sua rotina.</h2>
      <p>Onde você trabalha? Quem vai morar com você? Quanto quer gastar por mês? É assim que começo cada busca. Eu mesmo acompanho as visitas e ajudo você a comparar as propostas até a entrega das chaves.</p>
      <Link href="#contato" className={s.link}>Me conte seus planos <ArrowDownRight /></Link>
    </div>
    <div className={s.scene}><Image src="/images/caio-nunes/caio-planta.webp" alt="Caio conversa com um casal sobre a planta de um apartamento" fill sizes="(max-width: 760px) 100vw, 54vw" /></div>
  </section>;
}
