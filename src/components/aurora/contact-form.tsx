"use client";

import { type FormEvent } from "react";
import { WhatsappLogo } from "@phosphor-icons/react";
import { auroraContact } from "./data";
import { auroraResidences } from "./residences-data";

function startConversation(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const value = (key: string) => String(data.get(key) ?? "").trim();
  const residence = value("residence");
  const message = [
    `Olá! Meu nome é ${value("name")}. Gostaria de conhecer o Aurora em Camburi.`,
    residence ? `Tenho interesse na planta ${residence}.` : "Quero conhecer as opções de planta.",
    value("message"),
    value("email") && `Meu e-mail é ${value("email")}.`,
  ].filter(Boolean).join("\n");
  window.open(auroraContact(message), "_blank", "noopener,noreferrer");
}

export function AuroraContactForm() {
  return (
    <section className="au-inquiry au-wrap" id="contato" aria-labelledby="au-inquiry-title">
      <div className="au-invitation">
        <h2 id="au-inquiry-title">Venha conhecer <em>o Aurora.</em></h2>
        <p>Conte qual planta você quer visitar e quando pretende vir a Camburi. Nossa equipe combina o horário com você pelo WhatsApp.</p>
      </div>
      <form onSubmit={startConversation}>
        <div className="au-fields">
          <label>Nome<input name="name" autoComplete="name" required pattern=".*\S.*" maxLength={80} placeholder="Seu nome" /></label>
          <label>E-mail <span>(opcional)</span><input type="email" name="email" autoComplete="email" maxLength={120} placeholder="voce@exemplo.com" /></label>
        </div>
        <fieldset>
          <legend>Qual planta você quer conhecer?</legend>
          <div className="au-interest">
            {auroraResidences.map(home => (
              <label key={home.id}>
                <input type="radio" name="residence" value={home.name} />
                {home.name}
              </label>
            ))}
            <label><input type="radio" name="residence" value="" defaultChecked />Todas</label>
          </div>
        </fieldset>
        <label>Mensagem <span>(opcional)</span>
          <textarea name="message" rows={3} maxLength={600} placeholder="Quero visitar o Aurora no próximo sábado. Há horários disponíveis?" />
        </label>
        <div className="au-send">
          <button className="au-btn" type="submit"><WhatsappLogo />Continuar no WhatsApp</button>
          <small>Você revisa a mensagem antes de enviar.</small>
        </div>
      </form>
    </section>
  );
}
