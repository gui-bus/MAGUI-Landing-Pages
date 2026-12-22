"use client";

import Link from "next/link";
import { WhatsappLogo, Waves, Fish, Gear, Drop, Check, CaretDown } from "@phosphor-icons/react";
import { useState } from "react";
import { flowLink } from "./data";

const topics = [
  { title: "Meu primeiro aquário", icon: Waves, hint: "Onde você imagina seu aquário? Já tem as medidas?" },
  { title: "Espécies", icon: Fish, hint: "Que peixe ou coral você gostaria de conhecer?" },
  { title: "Equipamentos", icon: Gear, hint: "O que você quer instalar ou trocar no aquário?" },
  { title: "Manutenção", icon: Drop, hint: "Conte como está seu recife e o que você observou." },
];

export function FlowContactSection() {
  const [topic, setTopic] = useState(topics[0]);
  const [name, setName] = useState("");
  const [details, setDetails] = useState("");
  const message = [
    "Oi, FLOW!" + (name.trim() ? " Meu nome é " + name.trim() + "." : ""),
    "Quero conversar sobre " + topic.title.toLowerCase() + ".",
    details.trim(),
  ].filter(Boolean).join("\n");

  return <section className="fl-contact" id="contato" aria-labelledby="fl-talk">
    <div className="fl-wrap">
      <div>
        <h2 id="fl-talk">Vamos <em>mergulhar?</em></h2>
        <p>Do primeiro esboço aos cuidados com um recife que já cresceu, fale com a equipe da FLOW.</p>
      </div>
      <form onSubmit={e => e.preventDefault()}>
        <label>Como podemos chamar você?
          <input autoComplete="name" name="name" value={name} placeholder="Seu nome" maxLength={80} onChange={e => setName(e.target.value)} />
        </label>
        <fieldset>
          <legend>Sobre o que você quer conversar?</legend>
          <div>{topics.map(item => <label key={item.title}>
            <input type="radio" name="topic" checked={topic===item} onChange={() => setTopic(item)} />
            <item.icon aria-hidden />{item.title}<Check aria-hidden />
          </label>)}</div>
        </fieldset>
        <label>Mensagem <small>(opcional)</small>
          <textarea value={details} maxLength={800} rows={3} placeholder={topic.hint} onChange={e => setDetails(e.target.value)} />
        </label>
        <details>
          <summary>Prévia da mensagem <CaretDown /></summary>
          <p>{message}</p>
        </details>
        <Link href={flowLink(message)} target="_blank" rel="noopener noreferrer" className="fl-btn"><WhatsappLogo /> Continuar no WhatsApp</Link>
      </form>
    </div>
  </section>;
}
