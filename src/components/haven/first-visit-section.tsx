import Link from "next/link";
import Image from "next/image";
import { HavenAccordion } from "./accordion";
import { Scissors } from "@phosphor-icons/react/dist/ssr";

const steps = [
  { number: "01", title: "A conversa", text: "Você compartilha preferências, o que costuma incomodar e o que ajuda. Combinamos o horário e como preparar a chegada." },
  { number: "02", title: "O primeiro encontro", text: "Apresentamos o espaço e os materiais. Podemos começar por uma visita de familiarização, sem compromisso de cortar nesse dia." },
  { number: "03", title: "As suas escolhas", text: "Explicamos o que está previsto, ouvimos suas escolhas e definimos como pedir uma pausa. Acompanhantes são bem-vindos." },
  { number: "04", title: "O seu ritmo", text: "Durante o atendimento, seguimos observando e conversando. Podemos adaptar, fazer pausas ou combinar uma nova visita." },
];

export function HavenFirstVisitSection() {
  return (
    <section id="primeira-visita" className="hn-first-visit hn-section">
      <div className="hn-visit-divider hn-visit-divider-top" aria-hidden="true" data-hn-divider><Scissors size={18} weight="thin" /></div>
      <div className="hn-first-heading">
        <div><p className="hn-eyebrow">Antes da cadeira, a confiança</p><h2 data-hn-heading>Primeiro,<br /><em>um encontro.</em></h2></div>
        <div data-hn-reveal><p>Uma primeira visita não precisa começar pela tesoura. Pode começar por uma conversa, uma descoberta, um encontro.</p><Link href="#conversar" className="hn-text-link">Vamos combinar sua visita <span aria-hidden="true">↗</span></Link></div>
      </div>
      <div className="hn-first-experience">
        <figure className="hn-first-photo" data-hn-photo><div className="hn-first-photo-frame"><Image src="/images/haven/haven-editorial-detail.webp" fill sizes="(max-width: 800px) 90vw, (max-width: 1760px) 46vw, 810px" alt="Pente e tesoura de cabeleireiro sobre linho, apresentados com cuidado" className="hn-photo" /></div><figcaption><span>O encontro vem antes do corte.</span><p>O essencial é como<br />a gente cuida.</p></figcaption></figure>
        <div className="hn-first-reader"><p className="hn-first-reader-label">Seu caminho até a primeira visita</p><HavenAccordion items={steps} variant="visit" initiallyOpen={0} /></div>
      </div>
      <p className="hn-first-footnote" data-hn-reveal>Você pode fazer pausas. Pode vir acompanhado. Pode ser você.</p>
      <div className="hn-visit-divider hn-visit-divider-bottom" aria-hidden="true" data-hn-divider><Scissors size={18} weight="thin" /></div>
    </section>
  );
}
