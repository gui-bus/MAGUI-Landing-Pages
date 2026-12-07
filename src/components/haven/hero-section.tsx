import Image from "next/image";
import Link from "next/link";

export function HavenHeroSection() {
  return (
    <section id="inicio" className="hn-hero">
      <div className="hn-hero-intro">
        <p className="hn-eyebrow" data-hn-intro>Salão e barbearia inclusivos</p>
        <h1 data-hn-title aria-label="Cuidado no seu ritmo."><span>Cuidado</span>{" "}<span>no seu ritmo.</span></h1>
        <p className="hn-hero-description" data-hn-intro>Cuidar do cabelo também é se sentir à vontade. Uma experiência pensada com pessoas autistas e neurodivergentes.</p>
        <div className="hn-hero-actions" data-hn-intro><Link href="#conversar" className="hn-button hn-hero-primary">Planejar minha visita <span aria-hidden="true">↗</span></Link></div>
      </div>
      <figure className="hn-hero-visual" data-hn-hero-visual>
        <div className="hn-hero-photo-frame"><Image src="/images/haven/haven-hero-encontro.webp" fill priority sizes="(max-width: 800px) 100vw, (max-width: 1760px) 90vw, 1580px" alt="Cliente e profissional conversam com tranquilidade no salão Haven antes de começar o atendimento" className="hn-photo" /></div>
      </figure>
    </section>
  );
}
