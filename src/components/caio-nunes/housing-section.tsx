import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { housingSource } from "./data";
import s from "./page.module.css";

const stages = [
  ["Orçamento", "Quanto você quer gastar por mês? Vamos considerar a prestação, o condomínio e os custos da mudança."],
  ["Financiamento", "Organizamos as perguntas para o banco e comparamos as condições das propostas que você receber."],
  ["Visita e proposta", "Visitamos os imóveis, conferimos o entorno e revisamos juntos o que está incluído na proposta."],
  ["Entrega das chaves", "Acompanho a documentação e a vistoria com você, até a entrega das chaves."],
];

export function CaioHousingSection() {
  return <section id="minha-casa-minha-vida" className={s.section}>
    <p className={s.label}>Guia da primeira compra</p>
    <h2>Do orçamento às chaves.</h2>
    <ol className={s.steps}>
      {stages.map(([title, text], i) => <li key={title}>
        <span>0{i+1}</span><h3>{title}</h3><p>{text}</p>
      </li>)}
    </ol>
    <Link className={s.link} href={housingSource} target="_blank" rel="noopener noreferrer">
      Regras oficiais do Minha Casa, Minha Vida <ArrowUpRight />
    </Link>
  </section>;
}
