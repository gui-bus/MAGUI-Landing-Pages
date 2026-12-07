import Image from "next/image";
import Link from "next/link";
import { havenImages } from "./data";

export function HavenBrandSection() {
  return (
    <section id="sobre" className="hn-about hn-section">
      <figure className="hn-team-photo" data-hn-photo>
        <div className="hn-team-frame"><Image src={havenImages.people} fill sizes="(max-width: 800px) 90vw, (max-width: 1760px) 48vw, 845px" alt="Equipe da Haven reunida no salão" className="hn-photo" /></div>
        <figcaption><span>O jeito Haven de cuidar</span><p>Gente que escuta.<br />Cuidado que se adapta.</p></figcaption>
      </figure>
      <div className="hn-about-story">
        <p className="hn-eyebrow">A pessoa vem primeiro.</p>
        <h2 data-hn-heading>Antes do corte,<br /><em>uma conversa.</em></h2>
        <p className="hn-about-lead" data-hn-reveal>Seu jeito de sentir também faz parte do atendimento.</p>
        <p>Conhecer o pente, combinar uma pausa, ter alguém por perto. O que ajuda você também faz parte do cuidado.</p>
        <p>Materiais, etapas e formas de comunicação são combinados juntos, com respeito à sua autonomia.</p>
        <Link href="#primeira-visita" className="hn-text-link">Conheça a primeira visita <span aria-hidden="true">↗</span></Link>
      </div>
    </section>
  );
}
