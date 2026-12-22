import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react";

export const equipment = [
  { name: "Painéis", photo: "modulo", detail: "O número de módulos e a orientação das placas dependem do espaço disponível e das sombras que atravessam o telhado ao longo do dia." },
  { name: "Inversor", photo: "conversor", detail: "Além de converter a eletricidade, o inversor registra a geração. Esses dados permitem comparar o desempenho do sistema ao longo do tempo." },
  { name: "Consumo", photo: "living", detail: "Usar a máquina de lavar ou programar outros aparelhos para as horas de sol ajuda a aproveitar a energia no momento em que ela é gerada." },
  { name: "Bateria", photo: "reserva", detail: "O tamanho da reserva depende dos equipamentos que você quer manter ligados e de quantas horas eles precisam funcionar." },
];

type Props = { current: number; select: (index: number) => void };

export function Equipment({ current, select }: Props) {
  return (
    <section className="kr-tech kr-wrap" id="produtos" aria-label="Tecnologia e uso da energia solar">
      {equipment.map(({ name, photo, detail }, i) => (
        <article key={photo} id={"item-" + photo} data-selected={i === current}>
          <div className="kr-product">
            <Image src={`/images/kroma/${photo}.webp`} alt="" fill sizes="(max-width:760px) 90vw, 27vw" />
          </div>
          <div className="kr-details">
            <h3>
              <button onClick={() => select(i)} aria-expanded={i === current} aria-disabled={i === current} aria-controls={"kr-"+photo}>
                <span>0{i+1}</span>{name}<ArrowUpRight aria-hidden />
              </button>
            </h3>
            <p id={"kr-"+photo} aria-hidden={i !== current}>{detail}</p>
          </div>
        </article>
      ))}
    </section>
  );
}
