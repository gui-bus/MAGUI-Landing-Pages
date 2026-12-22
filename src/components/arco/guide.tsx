import Image from "next/image";
import { Eyebrow } from "./ui";

export function ArcoGuide() {
  return <section className="arc-guide arc-block" id="primeira-consulta">
    <figure data-arc-in>
      <Image src="/images/arco/planejamento.webp" alt="Modelo odontológico usado para explicar um procedimento" width={1536} height={1024} sizes="(max-width:720px) 90vw,45vw" />
      <Image src="/images/arco/espelho.webp" alt="" width={1536} height={1024} sizes="20vw" />
    </figure>
    <div>
      <Eyebrow>Primeira consulta</Eyebrow>
      <h2>Antes de tratar,<br /><em>vamos ouvir.</em></h2>
      <ol>
        <li><strong>Conversa</strong><p>Conte o que motivou a visita e o que gostaria de mudar ou manter no seu sorriso.</p></li>
        <li><strong>Avaliação</strong><p>O dentista examina sua boca, revisa os exames disponíveis e explica se precisa de outros registros.</p></li>
        <li><strong>Plano de tratamento</strong><p>Vocês definem prioridades. Tire suas dúvidas sobre opções, prazos e valores antes de decidir.</p></li>
      </ol>
    </div>
  </section>;
}
