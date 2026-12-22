"use client";

import { Check, ClipboardText } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import { useState } from "react";
import { FieldLabel } from "./ui";

const tasks = [
  "Anotar a espécie, a idade e o que mudou na rotina",
  "Fotografar o recinto e registrar a alimentação habitual",
  "Separar exames anteriores e a lista de medicamentos",
  "Confirmar o transporte e o preparo com a equipe",
];

export function Visit() {
  const [done, setDone] = useState<string[]>([]);
  return (
    <section className="pvt-visit pvt-block" id="primeira-visita">
      <Image className="pvt-toucan" src="/images/powervet/tucano.webp" alt="" width={1983} height={793} sizes="100vw" />
      <div>
        <FieldLabel>Primeira consulta</FieldLabel>
        <h2>O que levar<br /><em>na primeira visita?</em></h2>
        <p>Use a lista para organizar o que já tem em mãos. Se faltar alguma informação, converse com a equipe.</p>
      </div>
      <div className="pvt-check">
        <div><ClipboardText size={25} /> Sua lista <output>{done.length} de {tasks.length}</output></div>
        <progress value={done.length} max={tasks.length} aria-label="Progresso da lista" />
        {tasks.map(task => (
          <label key={task}>
            <input type="checkbox" checked={done.includes(task)} onChange={event => setDone(
              event.target.checked ? [...done, task] : done.filter(item => item !== task)
            )} />
            <span><Check weight="bold" size={16} /></span>{task}
          </label>
        ))}
      </div>
    </section>
  );
}
