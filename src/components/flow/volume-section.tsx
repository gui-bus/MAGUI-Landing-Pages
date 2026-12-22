"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react";
import { flowLink } from "./data";

const dimensions = ["Comprimento", "Largura", "Altura"];
const limits = [240, 100, 100];

export function FlowVolumeSection() {
  const [values, setValues] = useState([60, 40, 50]);
  const [length, width, height] = values;
  const liters = length * width * height / 1000;
  const formatted = liters.toLocaleString("pt-BR", { maximumFractionDigits: 3 });
  const message = `Oi, FLOW! Quero planejar um aquário de ${values.join(" × ")} cm, com volume bruto de ${formatted} litros.`;

  return <section className="fl-volume fl-space" id="volume">
    <div className="fl-wrap">
      <div>
        <span className="fl-chapter">03 / Calculadora</span>
        <h2>Quanto <em>cabe?</em></h2>
        <p>Ajuste as medidas internas para calcular o volume bruto. O espaço ocupado pelas rochas, pela areia e pela borda livre reduz a quantidade de água.</p>
        {dimensions.map((label, i) => <label key={label}>
          {label}<strong>{values[i]} cm</strong>
          <input type="range" min={20} max={limits[i]} step={1} value={values[i]}
            aria-valuetext={values[i] + " centímetros"} aria-label={label}
            style={{backgroundSize: (values[i]-20)/(limits[i]-20)*100+"% 100%"}}
            onChange={event => {
              const next = event.target.valueAsNumber;
              setValues(old => old.map((v, j) => i === j ? next : v));
            }} />
        </label>)}
      </div>
      <div className="fl-result">
        <Tank length={length} width={width} height={height} />
        <span>Volume bruto</span>
        <output>{formatted} L</output>
        <Link href={flowLink(message)} target="_blank" rel="noopener noreferrer" className="fl-btn">Enviar medidas <ArrowUpRight /></Link>
      </div>
    </div>
  </section>;
}


function Tank({ length, width, height }: { length: number; width: number; height: number }) {
  // Keep even the smallest dimensions legible in the schematic.
  const x = 140 + length;
  const y = 55 + height * 1.35;
  const d = 32 + width * .72;
  const top = `0,0 ${x},0 ${x+d},${-d/2} ${d},${-d/2}`;
  return <svg viewBox="0 -10 600 350" aria-hidden className="fl-tank">
    <defs>
      <linearGradient id="fl-glass" x2="0" y2="1">
        <stop stopColor="#80ffec" stopOpacity=".65" />
        <stop offset="1" stopColor="#0b8899" stopOpacity=".16" />
      </linearGradient>
      <pattern id="fl-grid" width="22" height="22" patternUnits="userSpaceOnUse">
        <path d="M22 0H0V22" stroke="#b2fff5" strokeOpacity=".2" fill="none" />
      </pattern>
    </defs>
    <g transform={`translate(${300-(x+d)/2} ${166-y/2+d/4})`} stroke="#a4fff1" fill="none" strokeLinejoin="round">
      <polygon points={top} transform={`translate(0 ${y})`} fill="url(#fl-grid)" strokeDasharray="4 5" />
      <path d={`M${d} ${-d/2}v${y}`} strokeDasharray="4 5" />
      <path d={`M0 12H${x}v${y-12}H0Z`} fill="url(#fl-glass)" />
      <path d={`M${x} 12l${d} ${-d/2}v${y-12}l${-d} ${d/2}Z`} fill="#168ba5" fillOpacity=".45" />
      <polygon points={top} transform="translate(0 12)" fill="#83f9e4" fillOpacity=".48" />
      <polygon points={top} strokeWidth="2" />
      <path d={`M0 0v${y}h${x}V0m0 ${y}l${d} ${-d/2}v${-y}`} strokeWidth="2" />
      <g stroke="none" fill="#d4fff7" fontSize="19" textAnchor="middle">
        <text x={x/2} y={y+30}>{length} cm</text>
        <text x={x+d/2+12} y={-d/2-14}>{width} cm</text>
        <text transform={`translate(-18 ${y/2}) rotate(-90)`}>{height} cm</text>
        {[.18,.65,.78,.34,.72,.24].map((pos,i) => <circle key={pos} cx={x*pos} cy={y-12-i*3} r={2+i%3} style={{ animationDelay: -i*.81+"s" }} />)}
      </g>
    </g>
  </svg>;
}
