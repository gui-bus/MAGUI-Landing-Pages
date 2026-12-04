"use client";

import { useEffect, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { AuroraPlanDrawing } from "./plan-drawing";
import { auroraResidences as residences } from "./residences-data";

export function AuroraResidencesSection() {
  const [selected, setSelected] = useState(0);
  const plan = residences[selected];

  useEffect(() => {
    let cancelled = false;
    import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
      if (!cancelled) ScrollTrigger.refresh();
    });
    return () => { cancelled = true; };
  }, [selected]);

  function changeTab(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = event.key === "ArrowRight" ? (index + 1) % residences.length
      : event.key === "ArrowLeft" ? (index + residences.length - 1) % residences.length
      : event.key === "Home" ? 0 : event.key === "End" ? residences.length - 1 : null;
    if (next === null) return;
    event.preventDefault();
    setSelected(next);
    document.getElementById(`aurora-residence-tab-${next}`)?.focus();
  }

  return <section id="residencias" className="aurora-residences" aria-labelledby="aurora-residences-title">
    <div className="aurora-container">
      <div className="aurora-section-heading">
        <div><p className="aurora-kicker">Três formas de morar.</p><h2 id="aurora-residences-title">Um espaço. <br />Todo seu.</h2></div>
        <p>Da porta aberta para o jardim ao último olhar para o mar. Encontre a planta que combina com a sua maneira de viver.</p>
      </div>
      <div className="aurora-residence-tabs" role="tablist" aria-label="Escolha uma residência">
        {residences.map((item, index) => <button key={item.name} id={`aurora-residence-tab-${index}`} role="tab"
          aria-selected={selected === index} aria-controls="aurora-residence-panel" tabIndex={selected === index ? 0 : -1}
          onKeyDown={event => changeTab(event, index)} onClick={() => setSelected(index)}>
          <span>{item.name}</span><span>{item.area} m²</span>
        </button>)}
      </div>
      <div id="aurora-residence-panel" role="tabpanel" aria-labelledby={`aurora-residence-tab-${selected}`} tabIndex={0} className="aurora-residence-panel">
        <div className="aurora-residence-transition">
          <div className="aurora-plan"><div className="aurora-plan-stage">
            <div className="aurora-plan-book-label"><span>Residência {plan.name}</span><span>{plan.area} m²</span></div>
            <div className="aurora-plan-art" tabIndex={0} role="group" aria-label={`Planta da residência ${plan.name}: áreas por ambiente`}>
              {residences.map(item => <div key={item.id} className={`aurora-plan-layer${item.id === plan.id ? " is-active" : ""}`} aria-hidden={item.id !== plan.id}>
                <AuroraPlanDrawing plan={item} />
              </div>)}
            </div>
          </div></div>
          <div key={`copy-${plan.name}`} className="aurora-residence-copy">
            <p className="aurora-area">{plan.area}<span>m² privativos</span></p><h3>{plan.title}</h3><p>{plan.description}</p>
            <div className="aurora-plan-specs"><span>{plan.suites}</span><span>{plan.parking}</span></div>
            <ul>{plan.details.map((detail, index) => <li key={detail}>
              <span className="aurora-feature-icon" aria-hidden="true"><svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                {index === 0 ? <><path d="M14 24V13M14 18C5 18 4 11 5 6c6 0 9 3 9 9M14 15c0-7 4-10 10-10 1 7-3 11-10 11" /><path d="M5 24h18" /></> : index === 1 ? <><path d="M4 5h20v18H4zM4 15h10V5M14 15h10M14 15v8" /><path d="M7 19h3M18 9h3" /></> : <><path d="M5 23V5h18v18M3 23h22M14 5v18M5 14h18" /><path d="M18 9h1M8 18h2" /></>}
              </svg></span><span>{detail}</span>
            </li>)}</ul>
            <Link href="#contato" className="aurora-button">Quero conhecer esta residência</Link>
          </div>
        </div>
      </div>
    </div>
  </section>;
}
