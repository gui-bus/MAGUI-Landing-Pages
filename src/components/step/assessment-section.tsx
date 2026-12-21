"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, WhatsappLogo } from "@phosphor-icons/react";
import { stepWhatsappMessage, stepWhatsappNumber } from "./data";

const concerns = ["Sujeira", "Manchas", "Odor", "Desgaste", "Manutenção"];

export function StepAssessmentSection() {
  const [selected, setSelected] = useState<string[]>([]);
  const [model, setModel] = useState("");
  const message = [
    stepWhatsappMessage,
    model.trim() && `Modelo: ${model.trim()}`,
    selected.length > 0 && `Motivo do contato: ${selected.join(", ")}.`,
  ].filter(Boolean).join("\n");

  return (
    <section className="st-assess" id="contato">
      <div className="st-width st-pad">
        <div>
          <h2>É a vez do seu par.</h2>
          <p>Conte o que você percebeu no tênis. No WhatsApp, revise a mensagem e anexe fotos das laterais, da sola e dos detalhes.</p>
        </div>
        <div className="st-request">
          <fieldset>
            <legend>O que você quer avaliar?</legend>
            <div>
              {concerns.map(item => (
                <label key={item}>
                  <input type="checkbox" checked={selected.includes(item)}
                    onChange={() => setSelected(list => list.includes(item)
                      ? list.filter(value => value !== item) : [...list, item])} />
                  <Check weight="bold" aria-hidden />{item}
                </label>
              ))}
            </div>
          </fieldset>
          <label htmlFor="st-model">Qual é o modelo? <small>(opcional)</small></label>
          <input id="st-model" placeholder="Marca e modelo do tênis" maxLength={100}
            value={model} onChange={e => setModel(e.target.value)} />
          <Link href={`https://wa.me/${stepWhatsappNumber}?text=${encodeURIComponent(message)}`}
            className="st-btn" target="_blank" rel="noopener noreferrer">
            <WhatsappLogo /> Continuar no WhatsApp
          </Link>
        </div>
      </div>
    </section>
  );
}
