import Image from "next/image";
import Link from "next/link";
import { havenImages } from "./data";

export function HavenVisitSection() {
  return (
    <section id="espaco" className="hn-space hn-section">
      <div className="hn-space-top"><p className="hn-eyebrow">O espaço Haven</p><p>Um lugar para chegar do seu jeito.</p></div>
      <div className="hn-space-layout">
        <figure className="hn-space-photo" data-hn-space><Image src={havenImages.space} fill sizes="(max-width: 800px) 100vw, (max-width: 1760px) 74vw, 1300px" alt="Salão Haven com cadeiras azuis, luz natural e um canto de espera" className="hn-photo" /><figcaption>Luz, conforto e espaço para uma pausa.</figcaption></figure>
        <div className="hn-space-copy"><h2 data-hn-heading>Entre.<br /><em>Fique à vontade.</em></h2><p>Conhecer o ambiente também faz parte do cuidado. Podemos apresentar os materiais, conversar sobre os sons e combinar o que torna a sua visita mais confortável.</p><Link href="#conversar" className="hn-text-link">Quero conhecer antes de cortar <span aria-hidden="true">↗</span></Link></div>
      </div>
      <div className="hn-space-closing"><span>Familiaridade também é cuidado.</span><p>Às vezes, o primeiro passo<br />é apenas <em>se sentir em casa.</em></p></div>
    </section>
  );
}
