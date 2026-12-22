import Link from "next/link";
import { ArrowDownRight, Plus } from "@phosphor-icons/react/ssr";
import { faqItems } from "./faq-items";

export function FaqSection() {
  return <section id="faq" className="mg-faq" aria-labelledby="faq-title">
    <div data-home-reveal>
      <h2 id="faq-title">Perguntas<br /><em>frequentes.</em></h2>
      <Link href="#contato" className="mg-seal" aria-label="Fazer outra pergunta">
        <svg viewBox="0 0 160 160" aria-hidden="true">
          <defs><path id="mg-circle" d="M80 80m-61 0a61 61 0 1 1 122 0a61 61 0 1 1-122 0" /></defs>
          <text><textPath href="#mg-circle" textLength="383">FAZER OUTRA PERGUNTA ✳ FAZER OUTRA PERGUNTA ✳ </textPath></text>
        </svg>
        <ArrowDownRight />
      </Link>
    </div>
    <div data-home-reveal>{faqItems.map((item,i) =>
      <details name="studio-faq" key={item.question} open={i === 0}>
        <summary><small aria-hidden="true">0{i+1}</small>{item.question}<Plus /></summary>
        <p>{item.answer}</p>
      </details>
    )}</div>
  </section>;
}
