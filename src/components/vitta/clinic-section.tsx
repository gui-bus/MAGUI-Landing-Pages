import Image from "next/image";
import Link from "next/link";
import { images, links } from "./data";

const details = [
  ["Um tempo só seu", "Escuta, avaliação e orientação para você entender cada escolha do seu cuidado."],
  ["Cuidado com presença", "Atendimento individual, em um ambiente pensado para acolher com tranquilidade."],
  ["Perto da sua rotina", "No bairro dos Jardins, em São Paulo. Agende sua avaliação e venha nos conhecer."],
];

export function VittaClinicSection() {
  return (
    <section id="clinica" className="vv-clinic vv-section">
      <div className="vv-section-index">
        <span>O espaço VITTA</span>
        <span>Jardins, São Paulo</span>
      </div>
      <div className="vv-clinic-intro">
        <h2 data-vv-heading>Um lugar para<br />cuidar com calma.</h2>
        <div>
          <p>Entre uma pausa e uma conversa, o cuidado ganha espaço. Um ambiente reservado, uma equipe atenta e tempo para olhar para você.</p>
          <Link href={links.whatsapp} target="_blank" rel="noreferrer" className="vv-text-link">Agendar minha visita</Link>
        </div>
      </div>
      <figure className="vv-clinic-panorama" data-vv-photo>
        <Image src={images.wallpaper} fill sizes="(max-width: 1760px) 90vw, 1584px" alt="Ambiente claro da VITTA, com materiais naturais, recepção em tons minerais e detalhes em sálvia" className="vv-image" />
        <figcaption>Presença em cada detalhe.</figcaption>
      </figure>
      <div className="vv-clinic-details">
        {details.map(([title, text]) => (
          <div key={title}><h3>{title}</h3><p>{text}</p></div>
        ))}
      </div>
    </section>
  );
}
