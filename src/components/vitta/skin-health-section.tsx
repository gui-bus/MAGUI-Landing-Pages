import Image from "next/image";
import Link from "next/link";
import { images, links } from "./data";

export function VittaSkinHealthSection() {
  return (
    <section id="pele" className="vv-about vv-section">
      <div className="vv-section-index">
        <span>A essência VITTA</span><span>Ciência + escuta + você</span>
      </div>
      <div className="vv-about-intro">
        <h2 data-vv-heading>Sua pele merece<br />um olhar inteiro.</h2>
        <p>A sua rotina, as mudanças da sua pele e o que você espera do cuidado fazem parte da mesma conversa. Na VITTA, cada plano nasce da escuta e de uma avaliação individual.</p>
      </div>
      <div className="vv-about-collage">
        <figure className="vv-team-photo" data-vv-photo>
          <Image src={images.team} fill sizes="(max-width: 760px) 90vw, 58vw" alt="Retrato editorial da equipe de cuidado estético VITTA em um ambiente claro e acolhedor" className="vv-image" />
          <figcaption>Um cuidado feito por pessoas, para pessoas.</figcaption>
        </figure>
        <div className="vv-about-aside">
          <div className="vv-clinic-photo" data-vv-photo>
            <Image src={images.consultation} fill sizes="(max-width: 760px) 45vw, 28vw" alt="Conversa individual de avaliação da pele em uma sala reservada" className="vv-image" />
          </div>
          <p>Tempo para ouvir.<br />Critério para indicar.<br />Presença para acompanhar.</p>
          <Link href={links.whatsapp} target="_blank" rel="noreferrer" className="vv-text-link">Conheça a nossa forma de cuidar</Link>
        </div>
      </div>
      <div className="vv-about-footnote">
        <span aria-hidden="true">✳</span>
        <p>Cuidar da pele é também respeitar o tempo,<br />a rotina e as escolhas de quem vive nela.</p>
      </div>
    </section>
  );
}
