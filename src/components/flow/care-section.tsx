"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus, Eye, Notebook, SlidersHorizontal } from "@phosphor-icons/react";

const care = [
  ["Observar", "Acompanhe o comportamento dos peixes, a aparência dos corais e o movimento da água. Se notar uma mudança, anote quando começou e fotografe o aquário."],
  ["Registrar", "Mantenha um histórico dos testes, das trocas de água e das mudanças de iluminação. Comparar os registros ajuda a equipe a entender o que mudou."],
  ["Revisar", "Confira bombas, luminárias e filtragem com a equipe. O calendário de manutenção depende dos equipamentos, do volume e dos habitantes do seu recife."],
];
const faq = [
  ["Posso começar sem experiência?", "Sim. A primeira conversa serve para entender seu espaço, o tempo que você tem para os cuidados e quais espécies gostaria de observar."],
  ["Quanto custa montar um aquário marinho?", "O orçamento depende das medidas, do móvel e dos equipamentos necessários para as espécies escolhidas. Use a calculadora e envie as medidas para receber uma proposta."],
  ["Já tenho um aquário. Posso pedir orientação?", "Pode. Conte como o sistema está montado e envie fotos, o volume do aquário, a lista de habitantes e os testes mais recentes que tiver."],
  ["Quando posso colocar os primeiros peixes?", "A equipe acompanha a ciclagem e avalia os testes de água antes da introdução dos animais. O prazo varia de um sistema para outro."],
  ["Posso conhecer as espécies na loja?", "Sim. Se você procura uma espécie específica, consulte a disponibilidade pelo WhatsApp antes da visita."],
];

export function FlowCareSection() {
  const icons = [Eye, Notebook, SlidersHorizontal];
  const [open, setOpen] = useState(-1);
  return <>
    <section className="fl-routine" id="cuidados">
      <div className="fl-care-shot">
        <Image src="/images/flow/care.webp" fill sizes="(max-width: 760px) 100vw, 46vw" alt="Aquarista posicionando um coral com uma pinça no recife" />
      </div>
      <div className="fl-care-copy">
        <h2>Depois da <em>montagem.</em></h2>
        <ol>
          {care.map(([title, copy], i) => {
            const Icon = icons[i];
            return <li key={title}>
              <span><Icon aria-hidden /></span>
              <div><h3>{title}</h3><p>{copy}</p></div>
            </li>;
          })}
        </ol>
      </div>
    </section>
    <section id="duvidas" className="fl-faq fl-wrap fl-space">
      <h2>Dúvidas <em>frequentes.</em></h2>
      {faq.map(([title, text], i) => <div className="fl-option" key={title}>
        <h3><button aria-expanded={i === open} aria-controls={"fl-faq-"+i} onClick={() => setOpen(open === i ? -1 : i)}>
          {title}<Plus />
        </button></h3>
        <div id={"fl-faq-"+i} aria-hidden={i !== open}><div><p>{text}</p></div></div>
      </div>)}
    </section>
  </>;
}
