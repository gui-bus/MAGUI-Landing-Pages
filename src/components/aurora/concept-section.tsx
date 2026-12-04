import Image from "next/image";

export function AuroraConceptSection() {
  return <section id="o-aurora" className="aurora-concept aurora-container" aria-labelledby="aurora-concept-title">
    <div className="aurora-concept-heading"><p className="aurora-kicker">O essencial, por perto.</p><h2 id="aurora-concept-title">Há lugares que <br />mudam o ritmo <br />dos nossos dias.</h2></div>
    <div className="aurora-concept-copy"><span className="aurora-sun" aria-hidden="true"><svg viewBox="0 0 100 70" fill="none"><path d="M5 61H95M22 61a28 28 0 0 1 56 0M50 20V5M21 34 10 23M79 34 90 23M34 23 28 9M66 23 72 9" stroke="currentColor" strokeWidth="1.3" /></svg></span><p>No Aurora, a arquitetura faz espaço para o que importa: a luz que atravessa a sala, a conversa que se estende na varanda e o tempo que volta a ser seu.</p><p>Um residencial de baixa altura, com terraços generosos e ambientes que se abrem para o verde. Pensado para quem quer viver o litoral com a intimidade de uma casa.</p></div>
    <figure className="aurora-concept-image"><div className="aurora-image-frame"><Image src="/images/aurora/living.webp" alt="Living do Aurora conectado a um amplo terraço, com madeira, linho e luz natural" fill sizes="(max-width: 760px) 90vw, 88vw" className="aurora-editorial-photo" /></div><figcaption><span>Dentro, conforto. Do lado de fora, horizonte.</span><span>Living integrado ao terraço</span></figcaption></figure>
    <div className="aurora-materials"><p>Uma arquitetura <br />que respira.</p><div><h3>Madeira, pedra e luz.</h3><p>Materiais naturais, brises que filtram o sol e linhas suaves em diálogo com a paisagem. Uma linguagem que acolhe sem disputar a atenção com a natureza.</p></div><div><h3>Dentro e fora, juntos.</h3><p>Aberturas amplas aproximam o jardim da sala. Os terraços estendem a casa para o ar livre e criam novos lugares para os pequenos rituais de cada dia.</p></div></div>
  </section>;
}
