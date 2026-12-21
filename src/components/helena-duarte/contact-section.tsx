"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { User, HouseLine, Wallet, NotePencil, WhatsappLogo, ShieldCheck } from "@phosphor-icons/react";

import Link from "next/link";
import { helenaWhatsappHref } from "./data";
import { HelenaSelectField } from "./select-field";
import s from "./page.module.css";

const goals = ["Quero comprar", "Procuro um imóvel na planta", "Quero vender meu imóvel", "Quero conhecer possibilidades"];
const budgets = ["Prefiro conversar", "Até R$ 1 milhão", "De R$ 1 a 2 milhões", "De R$ 2 a 3 milhões", "Acima de R$ 3 milhões", "Não se aplica: quero vender"];

export function SellLink() {
  return (
    <Link href="#mensagem" className={s.button}
      onNavigate={() => window.dispatchEvent(new Event("helena:sell"))}>
      Quero vender <span aria-hidden="true">↓</span>
    </Link>
  );
}

export function HelenaContactSection() {
  const [message, setMessage] = useState("");
  const [goal, setGoal] = useState(goals[0]);
  const [budget, setBudget] = useState(budgets[0]);
  const [error, setError] = useState("");
  const reducedMotion = useReducedMotion();

  function changeGoal(value: string) {
    setGoal(value);
    setBudget(current => value === goals[2] ? budgets[5] : current === budgets[5] ? budgets[0] : current);
    setMessage("");
  }

  useEffect(() => {
    const selectSale = () => changeGoal(goals[2]);
    window.addEventListener("helena:sell", selectSale);
    return () => window.removeEventListener("helena:sell", selectSale);
  }, []);

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const name = String(values.get("name") ?? "").trim();
    if (name.length < 2) {
      setError("Me conte seu nome para começarmos a conversa.");
      (event.currentTarget.elements.namedItem("name") as HTMLInputElement).focus();
      return;
    }
    setError("");
    setMessage(`Olá, Helena! Meu nome é ${name}.\nMeu objetivo: ${values.get("goal")}.\nInvestimento previsto: ${values.get("budget")}.\nO que procuro: ${String(values.get("notes") ?? "").trim() || "Gostaria de conversar para entender as possibilidades."}`);
  }

  return (
    <form id="mensagem" className={s.contactAtelierForm} noValidate onSubmit={prepare} onChange={() => setMessage("")}>
      <h2>Fale com <em>Helena</em></h2>
      <div className={s.nameField}>
        <label className={s.fieldLabel} htmlFor="helena-contact-name">Como posso chamar você?</label>
        <div className={`${s.inputShell} ${error ? s.inputError : ""}`}>
          <User size={19} />
          <input
            id="helena-contact-name"
            name="name"
            autoComplete="given-name"
            required
            minLength={2}
            maxLength={80}
            placeholder="Seu nome"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? "helena-name-error" : undefined}
            onInput={() => setError("")}
          />
        </div>
        {error && <p id="helena-name-error" className={s.fieldError} role="alert">{error}</p>}
      </div>

      <div className={s.formRow}>
        <HelenaSelectField
          label="Seu momento"
          name="goal"
          value={goal}
          options={goals}
          icon={<HouseLine size={19} />}
          onChange={changeGoal}
        />
        <HelenaSelectField
          label="Investimento previsto"
          name="budget"
          value={budget}
          options={budgets}
          icon={<Wallet size={19} />}
          onChange={value => { setBudget(value); setMessage(""); }}
        />
      </div>

      <div className={s.notesField}>
        <label className={s.fieldLabel} htmlFor="helena-contact-notes">O que não pode faltar?</label>
        <div className={`${s.inputShell} ${s.textareaShell}`}>
          <NotePencil size={19} />
          <textarea
            id="helena-contact-notes"
            name="notes"
            maxLength={1000}
            rows={4}
            placeholder={goal === goals[2] ? "Bairro, metragem e características do seu imóvel…" : "Uma varanda com sol, espaço para a família, seu bairro preferido…"}
          />
        </div>
      </div>

      <button type="submit" className={`${s.button} ${s.formSubmit}`}>
        <WhatsappLogo size={20} /> Preparar minha conversa
      </button>

      <p className={s.formPrivacy}>
        <ShieldCheck size={16} /> Você revisa a mensagem antes de enviar pelo WhatsApp.
      </p>

      <AnimatePresence>
        {message && (
          <motion.div
            key="message"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.25 }}
            className={s.formResult}
            role="status"
          >
            <strong>Sua conversa está pronta.</strong>
            <p>{message}</p>
            <Link href={helenaWhatsappHref(message)} target="_blank" rel="noopener noreferrer" className={s.button}>
              Continuar no WhatsApp
            </Link>
            <small>Uma conversa direta comigo, com atenção ao seu momento e às suas prioridades.</small>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}
