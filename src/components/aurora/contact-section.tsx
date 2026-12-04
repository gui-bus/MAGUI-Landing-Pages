import Link from "next/link";
import { auroraWhatsappHref } from "./data";

const questions = [
  { title: "Qual é a proposta do Aurora?", answer: "Um residencial de baixa altura em Camburi, com arquitetura integrada à paisagem, terraços amplos e espaços de convivência próximos ao verde." },
  { title: "Quais são as opções de residência?", answer: "São três opções: Garden, com 128 m² e 2 suítes; Terraço, com 168 m² e 3 suítes; e Horizonte, com 218 m² e 4 suítes." },
  { title: "O que diferencia as residências?", answer: "A Garden aproxima a casa do jardim privativo. A Terraço amplia os espaços para receber. A Horizonte reúne quatro suítes e um terraço panorâmico no último pavimento." },
  { title: "Como recebo mais informações?", answer: "Use o botão de contato para conversar sobre o Aurora e conhecer os detalhes das residências e dos ambientes." },
];

export function AuroraFaqSection() {
  return <section className="aurora-faq aurora-container" aria-labelledby="aurora-faq-title"><div><p className="aurora-kicker">Antes de chegar.</p><h2 id="aurora-faq-title">Vale saber.</h2></div><div className="aurora-faq-list">{questions.map(question => <details key={question.title}><summary>{question.title}<span aria-hidden="true">+</span></summary><p>{question.answer}</p></details>)}</div></section>;
}

export function AuroraContactSection() {
  return <>

    <section id="contato" className="aurora-contact" aria-labelledby="aurora-contact-title">
      <div className="aurora-container aurora-contact-content">
        <div className="aurora-contact-heading"><p className="aurora-kicker">O seu próximo endereço começa aqui.</p><h2 id="aurora-contact-title">Vamos falar<br />sobre o Aurora?</h2></div>
        <div className="aurora-contact-action"><p>Conheça as residências e encontre o espaço que combina com a sua maneira de viver o litoral.</p><Link href={auroraWhatsappHref} target="_blank" rel="noopener noreferrer" className="aurora-button aurora-button-light">Converse sobre o Aurora<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M5 19 19 5M5 5h14v14" /></svg></Link></div>
      </div>
    </section>
  </>;
}
