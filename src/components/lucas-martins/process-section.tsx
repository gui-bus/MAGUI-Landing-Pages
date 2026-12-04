import { LucasIcon } from "./icon";
import s from "./page.module.css";

const stages = [
  { title: "Primeiro, você.", text: "Uma conversa sobre a sua rotina, suas prioridades e o que você espera dessa mudança.", detail: "O começo é uma boa conversa.", icon: "conversation" as const },
  { title: "Um plano possível.", text: "Entrada, orçamento e documentação organizados para avaliar as condições com a instituição financeira.", detail: "Uma base segura para os seus planos.", icon: "credit" as const },
  { title: "Escolher com clareza.", text: "Visitas e comparações de localização, planta e custo total, sempre com orientação próxima.", detail: "O seu jeito de viver ganha espaço.", icon: "map" as const },
  { title: "Até a sua chave.", text: "Acompanhamento da proposta à documentação, com cada etapa explicada para você.", detail: "Agora, um novo capítulo pode começar.", icon: "key" as const },
];

export function LucasProcessSection() {
  return <section id="como-trabalho" className={s.buildJourney} aria-labelledby="lucas-journey-title">
    <div className={s.buildIntro}><p>Da primeira conversa à sua chave</p><h2 id="lucas-journey-title">Seu próximo capítulo.{" "}<br /><em>Construído junto.</em></h2></div>
    <div className={s.buildLayout}>
      <div className={s.buildSticky}>
        <div className={s.buildDrawing} aria-hidden="true">
          <span className={s.buildCoordinate}>Um plano que ganha forma</span>
          <svg viewBox="0 0 600 500" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <g className={s.buildGrid} strokeWidth=".5"><path d="M40 360 320 200 570 345M40 400 320 240 570 385M80 420 360 260M140 450 420 290M200 480 480 320M40 320 290 465M100 285 350 430M160 250 410 395M220 215 470 360" /></g>
            <g data-house-phase="0"><path d="m100 335 205-118 200 115-205 120Z" /><path d="m100 350 200 116 205-119M100 335v15M300 452v14M505 332v15" /></g>
            <g data-house-phase="1"><path d="M100 335V180l200 116v156M300 296l205-119v155M100 180l205-118 200 115" /><path d="M132 353v-94l61 35v94M360 416v-94l66-38v94M226 337v-66l44 25v66Z" /></g>
            <g data-house-phase="2"><path d="m85 173 220-127 215 124-220 127ZM85 173v17l215 124 220-127v-17M300 297v17" /><path d="m160 164 145-84 140 81-145 84ZM208 136l140 81M257 108l140 81M230 204l145-84" /></g>
            <g data-house-phase="3" className={s.buildKey}><circle cx="435" cy="80" r="27" /><circle cx="435" cy="80" r="9" /><path d="m454 99 75 75 17-17-10-10-12 12-13-13 12-12-12-12-12 12" /></g>
          </svg>
          <div className={s.buildProgress} aria-hidden="true"><span /><i /><i /><i /><i /></div>
          <p className={s.buildCaption}>Não é só encontrar um imóvel.<br /><strong>É dar forma ao que vem depois.</strong></p>
        </div>
      </div>
      <ol className={s.buildSteps}>{stages.map((stage, index) => <li key={stage.title} data-build-step>
        <span className={s.buildStepNumber}>0{index + 1}<span>/ 04</span></span>
        <LucasIcon name={stage.icon} size={34} />
        <h3>{stage.title}</h3><p>{stage.text}</p><small>{stage.detail}</small>
      </li>)}</ol>
    </div>
    <div className={s.buildNote}><LucasIcon name="document" size={24} /><p><strong>A organização também faz parte do caminho.</strong> Eu oriento você sobre os documentos necessários e os canais seguros para compartilhar as informações. A lista final depende da operação e da instituição financeira.</p></div>
  </section>;
}
