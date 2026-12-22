"use client";

import { useId, useRef, useState } from "react";
import Image from "next/image";
import { useBooking } from "./booking";
import { User, Tooth, ChatCircleText, CalendarBlank, CaretDown, Check, Sun, SunHorizon, Users, Clock, MapPin, Plus, WhatsappLogo, ArrowUpRight } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { Curve, Eyebrow } from "./ui";
import { directions, doctors, services, whatsapp } from "./data";

const questions = [
  ["Preciso saber qual tratamento escolher?", "Você pode marcar uma avaliação e explicar o que está acontecendo. O dentista apresenta as possibilidades depois de ouvir você e examinar sua boca."],
  ["O que levar à primeira consulta?", "Leve um documento de identificação e, se tiver, exames recentes e a lista dos medicamentos que usa. Confirme com a recepção se precisa de mais alguma coisa."],
  ["Como saber o valor do tratamento?", "Você pode pedir à equipe o valor da avaliação pelo WhatsApp. O orçamento dos procedimentos é individual e depende do plano discutido na consulta."],
  ["A clínica atende pelo meu convênio?", "Informe à recepção o nome do seu plano e o tipo de atendimento desejado para confirmar a cobertura antes de marcar."],
  ["Posso escolher o dentista?", "Ao solicitar um horário, indique o profissional de sua preferência. A recepção confere a agenda e o tipo de atendimento."],
  ["Como remarcar ou cancelar um horário?", "Avise a equipe pelo WhatsApp com seu nome e a data da consulta. Se quiser remarcar, indique os períodos mais convenientes para você."],
];

export function ArcoContact() {
  const { treatment, choose } = useBooking();
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [day, setDay] = useState("Qualquer dia útil");
  const [reason, setReason] = useState("Primeira consulta");
  const [period, prefer] = useState("Sem preferência");
  const [person, select] = useState("Sem preferência");
  const message = [
    "Olá, ARCO!" + (name.trim() ? ` Meu nome é ${name.trim()}.` : ""),
    "Gostaria de agendar um horário.",
    `Motivo: ${reason}`,
    `Tratamento: ${treatment || "Avaliação geral"}`,
    `Profissional: ${person}`,
    `Dia: ${day}`,
    `Período: ${period}`,
    note.trim(),
    "Quais horários estão disponíveis?",
  ].filter(Boolean).join("\n");
  return <>
    <section id="duvidas" className="arc-faq arc-block">
      <div>
        <Eyebrow>Perguntas frequentes</Eyebrow>
        <h2>Ainda tem <em>dúvidas?</em></h2>
        <Link className="arc-line" href={whatsapp("Olá, ARCO! Tenho uma dúvida sobre o atendimento.")} target="_blank" rel="noreferrer">
          Fazer outra pergunta <ArrowUpRight size={18} />
        </Link>
      </div>
      <div>{questions.map(([title,text]) => (
        <details name="arc-faq" key={title}><summary>{title}<Plus size={22} /></summary><p>{text}</p></details>
      ))}</div>
      <Curve />
    </section>
    <section id="contato" className="arc-contact arc-block arc-dark">
      <div>
        <Eyebrow>Contato e agendamento</Eyebrow>
        <h2>Podemos <em>conversar?</em></h2>
        <p>Escolha suas preferências ou fale direto com a recepção. A equipe confirma a disponibilidade pelo WhatsApp.</p>
        <ul>
          <li><Clock />Segunda a sexta, das 8h às 19h</li>
          <li><Link href={directions} target="_blank" rel="noreferrer"><MapPin />Solicitar endereço e rota <ArrowUpRight /></Link></li>
          <li><Link href={whatsapp("Olá, ARCO! Gostaria de falar com a recepção.")} target="_blank" rel="noreferrer"><WhatsappLogo />Falar com a recepção <ArrowUpRight /></Link></li>
        </ul>
      </div>
      <form className="arc-plan" id="agendar" tabIndex={-1} aria-labelledby="arc-booking-title"
        onSubmit={event => event.preventDefault()}>
        <h3 id="arc-booking-title"><CalendarBlank /> Solicitar um horário</h3>
        <div className="arc-fields">
          <label>Seu nome
            <span className="arc-entry"><User /><input autoComplete="name" value={name} onChange={event => setName(event.target.value)}
              maxLength={80} placeholder="Como podemos chamar você?" /></span>
          </label>
          <Picker label="Tratamento" options={["Avaliação geral", ...services.map(([title]) => title), "Outro"]}
            value={treatment || "Avaliação geral"} change={choose} icon={<Tooth />} />
        </div>
        <fieldset><legend>Motivo da visita</legend>
          <div>{["Primeira consulta", "Retorno", "Outro"].map(item =>
            <button type="button" key={item} aria-pressed={item === reason} onClick={() => setReason(item)}>{item}</button>
          )}</div>
        </fieldset>
        <fieldset className="arc-professionals"><legend>Com quem você prefere se consultar?</legend>
          <div>{[...doctors.map(doctor => doctor.name), "Sem preferência"].map((item,index) =>
            <button type="button" key={item} aria-pressed={person === item} onClick={() => select(item)}>
              <span>{index < doctors.length
                ? <Image src="/images/arco/equipe.webp" width={1774} height={887} alt="" sizes="120px" />
                : <Users />}</span>
              {item}
              {person === item && <Check weight="bold" />}
            </button>
          )}</div>
        </fieldset>
        <Picker label="Dia de preferência" icon={<CalendarBlank />} value={day} change={setDay}
          options={["Qualquer dia útil","Segunda-feira","Terça-feira","Quarta-feira","Quinta-feira","Sexta-feira"]} />
        <fieldset><legend>Período</legend>
          <div>{["Manhã", "Tarde", "Sem preferência"].map((item,index) => {
            const Icon = [SunHorizon, Sun, Clock][index];
            return <button type="button" key={item} aria-pressed={item === period} onClick={() => prefer(item)}>
              <Icon />{item}
            </button>;
          })}</div>
        </fieldset>
        <label>Mensagem <small>(opcional)</small>
          <span className="arc-entry"><ChatCircleText /><textarea rows={2} maxLength={350} value={note} onChange={event => setNote(event.target.value)}
            placeholder="Tem alguma dúvida ou preferência de horário?" /></span>
        </label>
        <Link className="arc-action" href={whatsapp(message)} target="_blank" rel="noreferrer">
          <WhatsappLogo size={22} />Continuar no WhatsApp<ArrowUpRight size={18} />
        </Link>
      </form>
    </section>
  </>;
}

function Picker({label, options, value, change, icon}: {
  label: string; options: string[]; value: string; change: (value: string) => void; icon: React.ReactNode;
}) {
  const id = useId();
  const [active, setActive] = useState<number | null>(null);
  const open = active !== null;
  const list = useRef<HTMLUListElement>(null);
  function highlight(index: number) {
    const next = Math.max(0, Math.min(options.length - 1, index));
    setActive(next);
    requestAnimationFrame(() => list.current?.children[next]?.scrollIntoView({ block: "nearest", behavior: "instant" }));
  }
  function pick(index: number) {
    change(options[index]);
    setActive(null);
  }
  return <div className="arc-picker">
    <span id={id}>{label}</span>
    <button type="button" role="combobox" aria-labelledby={id} aria-expanded={open}
      aria-controls={id+"-list"} aria-activedescendant={open ? id+"-"+active : undefined}
      onBlur={() => setActive(null)}
      onClick={event => {
        event.currentTarget.focus({preventScroll: true});
        if (open) setActive(null);
        else highlight(options.indexOf(value));
      }}
      onKeyDown={event => {
        const key = event.key;
        if (key === "Escape") setActive(null);
        else if (key === "ArrowDown" || key === "ArrowUp") {
          highlight(active === null ? options.indexOf(value) : active + (key === "ArrowDown" ? 1 : -1));
        } else if (key === "Home" || key === "End") highlight(key === "Home" ? 0 : options.length - 1);
        else if (open && (key === "Enter" || key === " ")) pick(active);
        else return;
        event.preventDefault();
      }}>
      {icon}<span>{value}</span><CaretDown />
    </button>
    <ul ref={list} id={id+"-list"} role="listbox" aria-labelledby={id} hidden={!open}
      onMouseDown={event => event.preventDefault()}>
      {options.map((option,index) => (
        <li key={option} id={id+"-"+index} role="option" aria-selected={option === value}
          data-active={index === active} onClick={() => pick(index)}>
          {option}{option === value && <Check weight="bold" />}
        </li>
      ))}
    </ul>
  </div>;
}
