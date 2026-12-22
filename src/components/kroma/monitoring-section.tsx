"use client";

import { useState } from "react";
import { CloudSun, Sun } from "@phosphor-icons/react";

const weather = [
  { label: "Ensolarado", Icon: Sun, values: [0,1,3,6,12,18,27,39,53,68,76,84,89,95,99,98,95,90,84,76,65,55,46,34,24,16,9,4,2,1,0] },
  { label: "Nublado", Icon: CloudSun, values: [0,1,2,5,6,7,11,19,31,44,36,27,22,24,40,63,65,50,37,30,32,40,35,23,16,11,6,2,1,0,0] },
];

export function KromaMonitoringSection() {
  const [index, setIndex] = useState(0);
  return <section className="kr-monitor" id="monitoramento">
    <div className="kr-wrap">
      <div>
        <h2>O pulso do dia.</h2>
        <p>O monitoramento mostra a geração de energia ao longo do dia. Compare dois cenários para ver como as nuvens podem mudar a curva.</p>
        <div className="kr-picker">{weather.map(({ label, Icon }, i) =>
          <button key={label} aria-pressed={i === index} onClick={() => setIndex(i)}><Icon />{label}</button>)}
        </div>
      </div>
      <figure>
        <figcaption>Geração relativa <span>Exemplo ilustrativo</span></figcaption>
        <div className="kr-bars" role="img" aria-label={index === 0 ? "Geração com pico próximo ao meio-dia" : "Geração menor, com oscilações entre manhã e tarde"}>
          {weather[index].values.map((v, i) => <i key={i} style={{height: v+"%", transitionDelay: i*12+"ms"}} />)}
        </div>
        <div className="kr-times">{["06","09","12","15","18"].map(hour => <span key={hour}>{hour}h</span>)}</div>
      </figure>
    </div>
  </section>;
}
