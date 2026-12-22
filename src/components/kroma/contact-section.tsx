"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { Consumption } from "./consumption";
import { WhatsappLogo } from "@phosphor-icons/react";
import { phone, sectors } from "./data";

export function KromaContactSection({ children }: { children: ReactNode }) {
  const [type, setType] = useState("Residencial");
  const [city, setCity] = useState("");
  const [usage, setUsage] = useState("");
  const message = [
    "Olá, KROMA! Quero uma proposta de energia solar para um imóvel " + type.toLowerCase() + ".",
    city.trim() && "Local: " + city.trim(),
    usage && "Consumo mensal aproximado: " + usage + " kWh",
  ].filter(Boolean).join("\n");

  return <>
    <Consumption usage={usage} onChange={setUsage} />
    {children}
    <section className="kr-contact kr-space kr-wrap" id="contato">
    <div><h2>Vamos falar<br />do seu projeto?</h2>
      <p>Se tiver uma conta de luz em mãos, procure o consumo em kWh. Você também pode começar a conversa só com o tipo de imóvel.</p>
    </div>
    <div className="kr-request">
      <fieldset><legend>Tipo de imóvel</legend>
        <div className="kr-picker">{sectors.map(({name}) =>
          <button key={name} aria-pressed={type === name} onClick={() => setType(name)}>{name}</button>)}
        </div>
      </fieldset>
      <label>Cidade e estado<input placeholder="Ex.: Campinas, SP" maxLength={90} value={city} onChange={e => setCity(e.target.value)} /></label>
      <label>Consumo mensal em kWh<input inputMode="numeric" placeholder="Ex.: 450" maxLength={9} value={usage} onChange={e => setUsage(e.target.value.replace(/\D/g,""))} /></label>
      <Link className="kr-btn" target="_blank" rel="noopener noreferrer" href={`https://wa.me/${phone}?text=${encodeURIComponent(message)}`}><WhatsappLogo />Continuar no WhatsApp</Link>
    </div>
    </section>
  </>;
}
