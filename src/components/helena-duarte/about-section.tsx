import Image from "next/image";
import Link from "next/link";
import s from "./page.module.css";

export function HelenaAboutSection() {
  return <section id="sobre" className={s.personalSection} aria-labelledby="helena-personal-title">
    <div className={s.personalHeading}>
      <p>Conheça Helena Duarte</p>
      <h2 id="helena-personal-title">Antes de encontrar um lugar,{" "}<br />é preciso entender uma vida.</h2>
    </div>
    <div className={s.personalLayout}>
      <div className={s.personalLetter}>
        <p className={s.personalOpening}>Experiência para orientar.{" "}<br />Sensibilidade para entender.</p>
        <p>Há 14 anos, acompanho pessoas em uma das decisões mais importantes da vida. Nesse caminho, já participei de mais de 320 negociações — e aprendi que nenhum endereço conta a mesma história.</p>
        <p>Minha especialidade é conectar pessoas a imóveis de alto padrão em Curitiba. Conheço o mercado, observo os detalhes e faço questão de estar presente: na escolha, nas visitas, na negociação e no momento de receber as chaves.</p>
        <div className={s.personalSignoff}><span>Helena Duarte</span><p>Curadoria pessoal. Relações que permanecem.</p></div>
        <Link href="#contato" className={s.personalLink}>Quero conversar com a Helena<span aria-hidden="true">↗</span></Link>
      </div>
      <figure className={s.personalPortrait}>
        <div><Image src="/images/helena-duarte/helena.webp" alt="Helena Duarte em seu espaço de atendimento, com luz natural e vista para o jardim" fill sizes="(max-width: 700px) 88vw, 40vw" /></div>
        <figcaption><span>Escuta antes da busca.</span><span>Cuidado até a entrega.</span></figcaption>
      </figure>
    </div>
    <blockquote className={s.personalQuote}><span aria-hidden="true">“</span><p>A melhor negociação é aquela em que você tem certeza de que fez a escolha certa para a sua vida.</p></blockquote>
  </section>;
}
