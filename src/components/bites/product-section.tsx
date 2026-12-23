"use client";

import { useState, type CSSProperties } from "react";
import { Order } from "./ui";

const presets = [
  { label: "Reunião", guests: 10, portion: 8 },
  { label: "Aniversário", guests: 25, portion: 10 },
  { label: "Festão", guests: 50, portion: 12 },
];

export function Calculator() {
  const [guests, setGuests] = useState(20);
  const [portion, setPortion] = useState(10);
  const total = guests * portion;
  const guestsPct = ((guests - 1) / (200 - 1)) * 100;
  const portionPct = ((portion - 1) / (25 - 1)) * 100;

  return (
    <section id="calculadora" className="bt-count">
      <div className="bt-calc-band">
        <div className="bt-calc-result">
          <span className="bt-calc-kicker">Estimativa para a festa</span>
          <output htmlFor="guests portion">
            <strong>{total}</strong>
            <span>{total === 1 ? "salgadinho" : "salgadinhos"}</span>
          </output>
          <p className="bt-calc-summary">
            {guests} {guests === 1 ? "convidado" : "convidados"} · {portion} por pessoa
          </p>
          <Order label="Ver opções" />
        </div>

        <div className="bt-calc-panel">
          <h2>Vai dar pra<br />todo mundo?</h2>

          <div className="bt-presets" role="group" aria-label="Sugestões rápidas de festa">
            {presets.map((preset) => {
              const active = guests === preset.guests && portion === preset.portion;
              return (
                <button
                  key={preset.label}
                  type="button"
                  className={active ? "bt-preset is-active" : "bt-preset"}
                  onClick={() => {
                    setGuests(preset.guests);
                    setPortion(preset.portion);
                  }}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          <div className="bt-range-row">
            <label htmlFor="guests">
              <span>Convidados</span>
              <b>{guests}</b>
            </label>
            <input
              id="guests"
              type="range"
              min={1}
              max={200}
              value={guests}
              style={{ "--pct": `${guestsPct}%` } as CSSProperties}
              onChange={(e) => setGuests(+e.target.value)}
            />
          </div>

          <div className="bt-range-row">
            <label htmlFor="portion">
              <span>Salgadinhos por pessoa</span>
              <b>{portion}</b>
            </label>
            <input
              id="portion"
              type="range"
              min={1}
              max={25}
              value={portion}
              style={{ "--pct": `${portionPct}%` } as CSSProperties}
              onChange={(e) => setPortion(+e.target.value)}
            />
          </div>

          <small className="bt-calc-note">
            Confira as quantidades disponíveis na Mavelli antes de encomendar.
          </small>
        </div>
      </div>
    </section>
  );
}
