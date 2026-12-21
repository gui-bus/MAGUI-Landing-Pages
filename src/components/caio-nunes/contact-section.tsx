"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calculator, Check, HouseLine, MagnifyingGlass, WhatsappLogo } from "@phosphor-icons/react";
import { caioWhatsappHref } from "./data";
import s from "./page.module.css";

const interests = [
  { title: "Visitar um apê", text: "Quero visitar um apê", Icon: HouseLine },
  { title: "Financiamento", text: "Quero entender o financiamento", Icon: Calculator },
  { title: "Pesquisar", text: "Ainda estou pesquisando", Icon: MagnifyingGlass },
];

export function CaioContactSection() {
  const [message, setMessage] = useState("");
  const [error, setError] = useState(false);
  const preview = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (message) preview.current?.focus();
  }, [message]);

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name")).trim();
    if (name.length < 2) {
      setError(true);
      event.currentTarget.querySelector("input")?.focus();
      return;
    }
    setMessage(`Oi, Caio! Meu nome é ${name}. ${data.get("interest")}. ${String(data.get("notes")).trim()}`.trim());
  }

  return <section id="contato" className={s.contact}>
    <div>
      <p className={s.label}>Contato direto</p>
      <h2>O que você procura em um apê?</h2>
      <p>Me conte em que fase você está. A gente conversa pelo WhatsApp e decide o próximo passo juntos.</p>
      <div className={s.contactPhoto}>
        <Image src="/images/caio-nunes/caio-contato.webp" alt="Caio Nunes no bairro, lendo uma mensagem no celular" fill sizes="(max-width: 760px) 92vw, 40vw" />
      </div>
    </div>
    <form onSubmit={prepare} onChange={() => setMessage("")}>
      <label>Como você gosta de ser chamado?
        <input name="name" placeholder="Seu nome" autoComplete="given-name" maxLength={80} aria-invalid={error}
          onChange={() => setError(false)} aria-describedby={error ? "caio-name-error" : undefined} />
      </label>
      {error && <p id="caio-name-error" role="alert">Me conte seu nome para começarmos.</p>}
      <fieldset>
        <legend>Por onde começamos?</legend>
        <div className={s.interests}>
          {interests.map(({ title, text, Icon }, i) => (
            <label key={text}>
              <input className={s.sr} type="radio" name="interest" value={text} aria-label={text} defaultChecked={i===0} />
              <Icon size={28} aria-hidden />
              {title}
              <Check size={16} weight="bold" aria-hidden />
            </label>
          ))}
        </div>
      </fieldset>
      <label>Detalhes da sua busca <span>(opcional)</span>
        <textarea name="notes" rows={3} maxLength={500} placeholder="Bairro, número de quartos, orçamento…" />
      </label>
      {message ? <div className={s.preview} ref={preview} tabIndex={-1} role="group" aria-label="Revise a mensagem" aria-describedby="caio-message">
        <p id="caio-message">{message}</p>
        <Link className={s.button} href={caioWhatsappHref(message)} target="_blank" rel="noopener noreferrer">
          <WhatsappLogo /> Continuar no WhatsApp
        </Link>
      </div> : <button className={s.button}>Preparar minha mensagem <ArrowRight /></button>}
    </form>
  </section>;
}
