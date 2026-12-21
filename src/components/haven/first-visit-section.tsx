"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react";

const steps = [
  ["estudio", "Conheça o salão", "Pode entrar, escolher uma cadeira ou só olhar em volta. Se quiser vir antes do dia do corte, combine uma visita com a equipe.", "Ambiente do salão, com cadeiras verdes e espelhos ovais"],
  ["materiais", "Escolha os materiais", "Mostramos a tesoura, o pente e a máquina. Você pode perguntar como cada um funciona e avisar se algum som ou textura incomoda.", "Pente e tesoura sobre uma toalha"],
  ["pente", "Combine as pausas", "Um gesto, uma palavra ou uma mensagem. Escolha um sinal para parar e avise quando quiser continuar. Podemos terminar em outro dia.", "Profissional conversa com um menino antes do corte"],
  ["cachos", "Confira o resultado", "Antes de finalizar, confira o corte no espelho. Conte o que funcionou para repetirmos na próxima vez.", "Cliente sorri ao ver o corte finalizado"],
];

export function HavenFirstVisitSection() {
  const [step, change] = useState(0);
  return (
    <section className="hn-tour" id="primeira-visita">
      <div className="hn-wrap">
        <h2>Sua primeira visita</h2>
        <div className="hn-room">
          {steps.map(([photo,,,alt], i) =>
            <Image key={photo} src={`/images/haven/${photo}.webp`} alt={alt} fill sizes="92vw" aria-hidden={step !== i} />
          )}
          <div className="hn-guide">
            <div aria-live="polite">
              <span>Passo {step+1} de {steps.length}</span>
              <div key={step}><h3>{steps[step][1]}</h3><p>{steps[step][2]}</p></div>
            </div>
            <div className="hn-steps">
              <button className="hn-round" aria-label="Passo anterior" disabled={!step} onClick={() => change(step-1)}><ArrowLeft /></button>
              <progress value={step+1} max={steps.length} aria-label="Etapas da visita" />
              <button className="hn-round" aria-label="Próximo passo" disabled={step===steps.length-1} onClick={() => change(step+1)}><ArrowRight /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
