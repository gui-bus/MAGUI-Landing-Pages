"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, Plus, WhatsappLogo, X } from "@phosphor-icons/react";
import { useHavenService } from "./service-menu";
import { havenWhatsappNumber } from "./data";

const options = [
  "Conhecer o salão antes do corte", "Combinar um sinal de pausa",
  "Levar um acompanhante", "Conversar sobre os materiais",
  "Ter um atendimento em silêncio", "Receber um aviso antes de cada toque",
];

export function HavenVisitPlanner() {
  const { service, select } = useHavenService();
  const [chosen, setChosen] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const message = [
    "Oi, Haven! Quero planejar uma visita.",
    service && `Serviço de interesse: ${service}.`,
    chosen.length ? "Minhas preferências são\n• " + chosen.join("\n• ") : "",
    note.trim(), "Quais horários estão disponíveis?",
  ].filter(Boolean).join("\n\n");

  return (
    <section id="conversar" className="hn-plan">
      <div className="hn-wrap">
        <h2>Como você prefere ser recebido?</h2>
        {service && <button className="hn-selected" onClick={() => select("")} aria-label={`Remover serviço selecionado — ${service}`}>{service}<X /></button>}
        <p>Marque quantas opções quiser ou escreva do seu jeito.</p>
        <div className="hn-picks" role="group" aria-label="Preferências da visita">
          {options.map(option => {
            const picked = chosen.includes(option);
            return <button key={option} aria-pressed={picked}
              onClick={() => setChosen(picked ? chosen.filter(v => v !== option) : [...chosen, option])}>
              {picked ? <Check /> : <Plus />}{option}
            </button>;
          })}
        </div>
        <label>Algo mais que você gostaria de combinar?
          <textarea rows={2} maxLength={500} value={note} onChange={e => setNote(e.target.value)} placeholder="Escreva aqui, se quiser…" />
        </label>
        <Link className="hn-btn" href={`https://wa.me/${havenWhatsappNumber}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer">
          <WhatsappLogo /> Continuar no WhatsApp
        </Link>
        <small>Você pode revisar a mensagem antes de enviar.</small>
      </div>
    </section>
  );
}
