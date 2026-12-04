import Image from "next/image";
import Link from "next/link";

export function AuroraHeroSection() {
  return <>
    <section className="aurora-hero" aria-labelledby="aurora-title">
      <div className="aurora-hero-media"><Image src="/images/aurora/fachada.webp" alt="Perspectiva do residencial Aurora ao amanhecer, com terraços curvos integrados à vegetação do litoral" fill sizes="100vw" loading="eager" className="aurora-hero-photo" /></div>
      <div className="aurora-hero-shade" />
      <div className="aurora-hero-content aurora-container">
        <p data-aurora-intro>Aurora. Residências em Camburi.</p>
        <h1 id="aurora-title" data-aurora-intro>A vida encontra <br />um novo <br />horizonte.</h1>
        <p className="aurora-hero-description" data-aurora-intro>Residências entre a mata e o mar,<br className="aurora-mobile-break" /> em Camburi.</p>
        <div data-aurora-intro><Link href="#residencias" className="aurora-button aurora-button-light">Encontre o seu espaço</Link></div>
      </div>
      
    </section>
    <div className="aurora-facts aurora-container" aria-label="O projeto em um olhar">
      <p><strong>128 a 218 m²</strong><span>Espaço para viver</span></p>
      <p><strong>2 a 4 suítes</strong><span>Seu lugar de pausa</span></p>
      <p><strong>Camburi, SP</strong><span>Entre a serra e o mar</span></p>
      <Link href="#o-aurora" className="aurora-explore">Explore o Aurora<span className="aurora-scroll-line" aria-hidden="true" /></Link>
    </div>
  </>;
}
