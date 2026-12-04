import Image from "next/image";
import Link from "next/link";
import { images, links } from "./data";

export function VittaHeroSection() {
  return (
    <section id="inicio" className="vv-hero">
      <div className="vv-hero-top">
        <div className="vv-hero-copy">
          <p className="vv-kicker" data-vv-intro>Estética clínica. Do seu jeito.</p>
          <h1 data-vv-title>Pele viva.<br />Cuidado real.</h1>
          <div className="vv-hero-description" data-vv-intro>
            <p>Avaliação individual, protocolos por fases<br />e uma rotina que respeita a sua pele.</p>
            <Link href={links.whatsapp} target="_blank" rel="noreferrer" className="vv-button">Agendar minha avaliação <span aria-hidden="true">＋</span></Link>
          </div>
        </div>
        <div className="vv-hero-visual" data-vv-visual>
          <div className="vv-orbit vv-orbit-one" aria-hidden="true" />
          <div className="vv-orbit vv-orbit-two" aria-hidden="true" />
          <div className="vv-portrait">
            <Image src={images.hero} alt="Retrato editorial sobre o cuidado e a saúde da pele" fill sizes="(max-width: 760px) 82vw, 40vw" priority className="vv-image" />
          </div>
          <div className="vv-hero-seal"><span>Cada pele,</span><strong>um caminho.</strong><span className="vv-seal-symbol" aria-hidden="true">✳</span></div>
          <p className="vv-portrait-note">Beleza em todas as suas fases.</p>
        </div>
      </div>
      <div className="vv-hero-brand" aria-hidden="true" data-vv-brand>vitta<span>saúde da pele</span></div>
      <div className="vv-hero-baseline"><span>Saúde da pele, com presença.</span><Link href="#pele">Explore o cuidado <span aria-hidden="true">↓</span></Link><span>Jardins, São Paulo</span></div>
    </section>
  );
}
