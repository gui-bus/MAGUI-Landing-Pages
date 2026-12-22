"use client";

import { BowlFood, Camera, HouseLine, Waveform } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import { useState } from "react";
import { FieldLabel } from "./ui";

const topics = [
  { title: "Comportamento", icon: Waveform, photo: "mico", text: "Em que horário seu animal fica mais ativo? Anote quando uma mudança começou e quanto tempo costuma durar.", tip: "Um vídeo curto pode mostrar um movimento difícil de descrever." },
  { title: "Alimentação", icon: BowlFood, photo: "aves", text: "O que você costuma oferecer e o que sobra no fim do dia? Inclua os petiscos e os alimentos que seu animal passou a recusar.", tip: "Fotografe as porções e as embalagens dos alimentos." },
  { title: "Ambiente", icon: HouseLine, photo: "iguana", text: "Onde seu animal dorme, se alimenta e passa a maior parte do tempo? Pense nas mudanças recentes nesse espaço.", tip: "Uma foto mais aberta ajuda a mostrar a distribuição do recinto." },
];

export function Notebook() {
  const [index, choose] = useState(0);
  const topic = topics[index];
  return (
    <section id="caderno" className="pvt-notes pvt-block">
      <FieldLabel>Caderno do tutor</FieldLabel>
      <h2>O que observar <em>em casa?</em></h2>
      <div className="pvt-pages">
        <div role="group" aria-label="Temas do caderno">
          {topics.map(({ title, icon: Icon }, i) => (
            <button key={title} onClick={() => choose(i)} aria-pressed={index === i}>
              <Icon size={27} />{title}
            </button>
          ))}
        </div>
        <div key={topic.photo} aria-live="polite">
          <Image src={`/images/powervet/${topic.photo}.webp`} width={640} height={640} sizes="180px" alt="" />
          <p>{topic.text}</p>
          <small><Camera size={24} />{topic.tip}</small>
        </div>
      </div>
    </section>
  );
}
