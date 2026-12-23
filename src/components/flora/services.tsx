"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Plus } from "@phosphor-icons/react/ssr";
import { contact } from "./data";

const services = [
  ["plantio", "Troca de vaso", "Traga a planta para a bancada. A equipe avalia as raízes, ajuda a escolher o tamanho do novo vaso e faz o replantio com o substrato adequado."],
  ["balcao", "Orientação de cultivo", "Mostre fotos das folhas e do lugar onde a planta fica. Conte como você faz a rega para conversarmos sobre a luz, a umidade e os próximos cuidados."],
  ["varanda", "Composição de ambientes", "Traga as medidas da sua varanda ou sala e uma foto da luz que entra. Montamos combinações de plantas e vasos para você comparar na loja."],
  ["horta", "Montagem de hortas", "Escolha os temperos que usa na cozinha. A gente separa as mudas por necessidade de sol e água e monta a jardineira com você."],
];

export function FloraServices() {
  const [active, select] = useState(0);
  return (
    <section id="servicos" className="fg-services">
      <figure>
        {services.map(([file,title],i) => <Image key={file} src={`/images/flora/${file}.webp`} alt={title} fill sizes="(max-width: 760px) 90vw, 42vw" aria-hidden={Math.max(0,active) !== i} />)}
      </figure>
      <div>
        <span className="fg-kicker">Serviços na loja</span>
        <h2>Na bancada<br />com a equipe.</h2>
        {services.map(([,title,copy],i) => (
          <div className="fg-service" key={title}>
            <button aria-expanded={active === i} aria-controls={`fg-info-${i}`} onClick={() => select(active === i ? -1 : i)}>{title}<Plus /></button>
            <div id={`fg-info-${i}`} aria-hidden={active !== i} inert={active !== i}>
              <div><p>{copy}</p>
              <Link href={contact(`Oi, Flora! Como funciona o serviço de ${title.toLowerCase()} na loja?`)}>Perguntar à equipe <ArrowUpRight /></Link></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
