import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { Contours, Eyebrow } from "./ui";
import { doctors, whatsapp } from "./data";

export function ArcoCareSection() {
  return <section id="dentistas" className="arc-doctors arc-block arc-dark">
    <Contours />
    <div className="arc-doctor-title">
      <Eyebrow>Equipe clínica</Eyebrow><h2>Quem cuida <em>de você.</em></h2>
      <p>Conheça os dois dentistas da ARCO e escolha com quem gostaria de conversar.</p>
    </div>
    {doctors.map(doctor => <article key={doctor.name} data-arc-in>
      <figure>
        <Image src="/images/arco/equipe.webp" width={1774} height={887} alt={doctor.name} sizes="(max-width:720px) 160vw,60vw" />
      </figure>
      <h3>{doctor.name}</h3><strong>{doctor.practice}</strong>
      <p>{doctor.bio}</p>
      <Link className="arc-line" target="_blank" rel="noreferrer" href={whatsapp(`Olá, ARCO! Gostaria de verificar os horários do ${doctor.name}.`)}>
        Consultar horários <ArrowUpRight size={18} />
      </Link>
    </article>)}
  </section>;
}
