"use client";
import { useRef, useState } from "react";
import { ArrowRight, ArrowLeft, Check, WhatsappLogo } from "@phosphor-icons/react";
import Link from "next/link";
import { caioWhatsappHref } from "./data";
import s from "./page.module.css";

const steps = [
  { question: "Em que momento você está?", options: ["Quero sair do aluguel", "Quero morar por conta própria", "Preciso de mais espaço para a família"] },
  { question: "Qual é a sua maior dúvida?", options: ["Entrada e financiamento", "Minha Casa, Minha Vida", "Qual imóvel combina comigo"] },
  { question: "Onde quer morar?", options: ["São Paulo", "Santo André", "Quero explorar outras regiões"] },
];

export function CaioPlanSection() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState(["", "", ""]);
  const panel = useRef<HTMLDivElement>(null);
  function go(next: number) {
    setStep(next);
    panel.current?.focus({ preventScroll: true });
  }
  const current = steps[step];
  return <section id="seu-plano" className={s.plan}>
    <div>
      <p className={s.label}>Seu plano de compra</p>
      <h2>Vamos montar<br />seu plano?</h2>
      <p>Três perguntas para começar a conversa. Você escolhe se quer compartilhar as respostas comigo.</p>
    </div>
    <div className={s.quiz} ref={panel} tabIndex={-1} aria-live="polite">
      <div className={s.progress}>{steps.map((item, i) => <i key={item.question} data-filled={i <= step} />)}</div>
      {current ? <fieldset key={step}>
        <legend>{current.question}</legend>
        {current.options.map(option => <label key={option}>
          <input type="radio" name="choice" checked={answers[step] === option}
            onChange={() => setAnswers(values => values.map((v,i) => step === i ? option : v))} />
          {option}
        </label>)}
        <div className={s.actions}>
          {step > 0 && <button className={s.back} onClick={() => go(step-1)} aria-label="Voltar"><ArrowLeft /></button>}
          <button className={s.button} disabled={!answers[step]} onClick={() => go(step+1)}>
            {step === 2 ? "Ver meu ponto de partida" : "Continuar"} <ArrowRight />
          </button>
        </div>
      </fieldset> : <>
        <h3>Seu ponto de partida</h3>
        {answers.map(answer => <p key={answer}><Check /> {answer}</p>)}
        <Link className={s.button} target="_blank" rel="noopener noreferrer"
          href={caioWhatsappHref(`Oi, Caio! Montei meu plano.\n${answers.join("\n")}\nPodemos conversar?`)}>
          <WhatsappLogo /> Levar meu plano para o Caio
        </Link>
        <button className={s.link} onClick={() => { setAnswers(["","",""]); go(0); }}>Refazer minhas respostas</button>
      </>}
    </div>
  </section>;
}
