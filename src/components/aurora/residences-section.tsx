"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Check, Plus } from "@phosphor-icons/react";
import { auroraContact } from "./data";
import { auroraResidences, formatAuroraArea } from "./residences-data";
import { AuroraPlanDrawing } from "./plan-drawing";

const photos = ["sala", "mesa", "alto"];

export function AuroraResidencesSection() {
  const [index, choose] = useState(0);
  const [measured, setMeasured] = useState(false);
  const home = auroraResidences[index];
  const message = `Olá! Gostaria de saber mais sobre a residência ${home.name} de ${home.area} m² no Aurora, em Camburi.`;
  return <section id="residencias" className="au-homes au-wrap" aria-labelledby="au-homes-title">
    <h2 id="au-homes-title">Do jardim <em>ao horizonte.</em></h2>
    <p className="au-homes-intro">Um jardim só seu, uma varanda para receber ou a vista do último andar. Compare as três plantas do Aurora, de 128 a 218 m².</p>
    <div className="au-choices" role="group" aria-label="Escolha a residência">
      {auroraResidences.map((item,i) =>
        <button key={item.id} aria-pressed={index === i} onClick={() => choose(i)} aria-controls="au-selected">
          <Image src={`/images/aurora/${photos[i]}.webp`} alt="" fill sizes="30vw" />
          <Check size={26} weight="bold" aria-hidden />
          <span>{item.name}</span>
          <small>{item.area} m²</small>
        </button>
      )}
    </div>
    <div className="au-layout" id="au-selected">
      <div>
        <button type="button" className="au-visual" aria-pressed={measured}
          aria-label={`Mostrar áreas aproximadas da planta ${home.name}`}
          onPointerEnter={event => { if (event.pointerType === "mouse") setMeasured(true); }}
          onPointerLeave={event => { if (event.pointerType === "mouse") setMeasured(false); }}
          onClick={() => setMeasured(value => !value)}>
          {auroraResidences.map(item =>
            <AuroraPlanDrawing key={item.id} plan={item} active={item === home} />
          )}
          <span className="au-plan-hint">{measured ? "Áreas aproximadas · Ver planta mobiliada" : "Ver áreas por ambiente"}</span>
        </button>
      </div>
      <div className="au-sheet">
        <div className="au-stack" aria-live="polite">
          {auroraResidences.map(item =>
            <div key={item.id} aria-hidden={item !== home}>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
            </div>
          )}
        </div>
        <ul><li>{home.area} m²</li><li>{home.suites}</li><li>{home.parking}</li></ul>
        <details>
          <summary>Área por ambiente <Plus /></summary>
          <div className="au-stack">
            {auroraResidences.map(item =>
              <dl key={item.id} aria-hidden={item !== home}>{item.metrics.map(metric => <div key={metric.label}>
                <dt>{metric.label}</dt><dd>{formatAuroraArea(metric.area)}</dd>
              </div>)}</dl>
            )}
          </div>
        </details>
        <Link className="au-btn" href={auroraContact(message)} target="_blank" rel="noopener noreferrer">Consultar disponibilidade <ArrowUpRight /></Link>
      </div>
    </div>
  </section>;
}
