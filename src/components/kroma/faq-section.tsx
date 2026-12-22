"use client";

import { useState } from "react";
import { Plus } from "@phosphor-icons/react";

const questions = [
  ["Meu telhado recebe sol suficiente?", "A análise considera a orientação, a inclinação e as sombras de árvores e construções vizinhas em diferentes épocas do ano. Uma foto da cobertura ajuda na primeira conversa."],
  ["E se eu não tiver espaço no telhado?", "Podemos avaliar outras áreas, como o terreno, uma garagem ou um pergolado. A escolha depende do espaço disponível e das condições de instalação."],
  ["Preciso instalar uma bateria?", "Não necessariamente. Um sistema conectado à rede pode funcionar sem bateria. A decisão depende de quando você usa energia e se quer contar com uma reserva."],
  ["O que acontece se faltar energia na rua?", "Um sistema convencional conectado à rede desliga durante uma interrupção. Para manter equipamentos ligados, o projeto precisa prever alimentação de emergência e componentes compatíveis."],
  ["O que preciso enviar para pedir uma proposta?", "Informe a cidade, o tipo de imóvel e, se possível, o histórico de consumo dos últimos 12 meses. A equipe usa esses dados para entender a variação ao longo do ano."],
];

export function KromaFaq() {
  const [active, setActive] = useState(-1);
  return (
    <section className="kr-faq kr-wrap kr-space" id="duvidas">
      <h2>Dúvidas frequentes.</h2>
      {questions.map(([question, answer], i) => (
        <div key={question}>
          <h3><button aria-expanded={active === i} aria-controls={"kr-answer-"+i}
            onClick={() => setActive(active === i ? -1 : i)}>{question}<Plus /></button></h3>
          <div className="kr-fold" id={"kr-answer-"+i} aria-hidden={active !== i}><div><p>{answer}</p></div></div>
        </div>
      ))}
    </section>
  );
}
