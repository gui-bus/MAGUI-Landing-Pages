"use client";

import { Clock, MapPin, WhatsappLogo, PawPrint, SunHorizon, Sun, CalendarBlank, CheckCircle } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { contact, groups } from "./data";
import { PowervetHeroSection } from "./hero-section";
import { PowervetSpeciesSection } from "./species-section";
import Image from "next/image";
import { Specimen } from "./specimen";
import { FieldLabel } from "./ui";

const reasons = ["Primeira consulta", "Retorno", "Avaliação preventiva", "Nutrição", "Outro motivo"];

function Choices({ title, name, options, value, update, children }: {
  title: string; name: string; options: string[]; value: string;
  update: (value: string) => void; children?: (index: number) => ReactNode;
}) {
  return (
    <fieldset className={`pvt-${name}`}>
      <legend>{title}</legend>
      <div>
        {options.map((option, index) => (
          <label key={option}>
            <input type="radio" name={name} checked={option === value} onChange={() => update(option)} />
            {children?.(index)}
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function PowervetVisitFlow({ children }: { children: ReactNode }) {
  const [active, select] = useState(0);
  const [group, setGroup] = useState("");
  const [animal, setAnimal] = useState("");
  const [reason, setReason] = useState("Primeira consulta");
  const [period, setPeriod] = useState("Sem preferência");
  const message = [
    "Olá, POWERVET! Gostaria de solicitar um horário.",
    group && `Grupo: ${group}`,
    animal.trim() && `Animal: ${animal.trim()}`,
    `Atendimento: ${reason}`,
    `Período: ${period}`,
    "Quais horários estão disponíveis?",
  ].filter(Boolean).join("\n");

  return (
    <>
      <PowervetHeroSection select={select} />
      <PowervetSpeciesSection active={active} select={select} book={() => setGroup(groups[active].name)} />
      {children}
      <section className="pvt-return pvt-block" id="retorno">
        <Image className="pvt-return-animals" src="/images/powervet/retorno.webp" alt=""
          width={1254} height={1254} sizes="(max-width:760px) 94vw, 50vw" />
        <Image className="pvt-return-leaves" src="/images/powervet/folhas.webp" alt=""
          width={1254} height={1254} sizes="(max-width:760px) 42vw, 24vw" />
        <svg className="pvt-canopy" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
          <path fill="#356447" d="M0 30Q190 112 460 75T920 65T1440 20V120H0Z" />
          <path fill="currentColor" d="M0 12C300 144 510 16 805 61S1210 38 1440 8V120H0Z" />
        </svg>
        <div data-pvt-reveal>
          <FieldLabel>Depois da consulta</FieldLabel>
          <h2>Hora de <em>voltar?</em></h2>
          <p>Conte como foram os últimos dias em casa e separe os resultados dos exames. No retorno, vocês podem comparar as mudanças com a equipe.</p>
          <Link className="pvt-action" href="#agendar" onClick={() => setReason("Retorno")}>
            <CalendarBlank size={22} /> Marcar retorno
          </Link>
        </div>
      </section>
      <section className="pvt-book pvt-block" id="agendar">
        <div>
          <FieldLabel>Agendamento</FieldLabel>
          <h2>Vamos marcar<br /><em>uma consulta?</em></h2>
          <p>Prepare sua mensagem e envie pelo WhatsApp. A recepção vai confirmar a disponibilidade e o horário com você.</p>
          <div className="pvt-hours"><Clock size={23} /> Segunda a sexta, das 8h às 19h</div>
          <Link className="pvt-line" href={contact("Olá, POWERVET! Poderiam me enviar a localização da clínica?")} target="_blank" rel="noopener noreferrer">
            <MapPin size={21} /> Pedir localização
          </Link>
        </div>
        <div className="pvt-form" role="group" aria-label="Dados para a mensagem de agendamento">
          <Choices title="Grupo do animal" name="animals" options={[...groups.map(g => g.name), "Outra espécie"]}
            value={group} update={setGroup}>
            {i => i < groups.length ? <Specimen index={i} /> : <PawPrint size={33} />}
          </Choices>
          <label className="pvt-name">Qual é o animal?
            <span><PawPrint size={22} /><input value={animal} maxLength={70} placeholder="Ex. calopsita"
              onChange={e => setAnimal(e.target.value)} /></span>
          </label>
          <Choices title="Atendimento" name="reason" options={reasons} value={reason} update={setReason}>
            {i => <CheckCircle weight={reason === reasons[i] ? "fill" : "regular"} size={18} />}
          </Choices>
          <Choices title="Período de preferência" name="period" options={["Sem preferência", "Manhã", "Tarde"]}
            value={period} update={setPeriod}>
            {i => { const Icon = [Clock, SunHorizon, Sun][i]; return <Icon size={22} />; }}
          </Choices>
          <Link className="pvt-action" href={contact(message)} target="_blank" rel="noopener noreferrer">
            <WhatsappLogo size={23} /> Continuar no WhatsApp
          </Link>
          <small>O pedido só será enviado quando você confirmar a mensagem no WhatsApp.</small>
        </div>
      </section>
    </>
  );
}
