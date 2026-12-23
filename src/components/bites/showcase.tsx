"use client";

import { useState } from "react";
import { Info, X } from "@phosphor-icons/react/ssr";
import { Order, Photo } from "./ui";

const flavors = [
  ["frango", "Mini coxinha", "Frango desfiado e cremoso, envolto em massa fina com a pontinha crocante."],
  ["queijo", "Bolinha de queijo", "Casquinha que quebra na primeira mordida e queijo derretido que estica até a segunda."],
  ["quibe", "Quibe", "Trigo e carne por fora, carne moída bem temperada no centro."],
  ["risole", "Risole", "Uma meia-lua de massa empanada com presunto e queijo derretido."],
  ["croquete", "Croquete", "Carne desfiada por dentro e uma camada de farinha crocante por fora."],
  ["pastel", "Pastel de carne", "Massa fininha cheia de bolhas e um recheio suculento de carne moída."],
  ["bacalhau", "Bolinho de bacalhau", "Batata macia com lascas de bacalhau e cheiro-verde."],
  ["mandioca", "Bolinho de mandioca com carne seca", "Mandioca cremosa e carne seca desfiada no meio."],
  ["esfiha", "Esfiha de carne", "Três pontinhas douradas e uma massa fofinha que guarda o suco da carne."],
  ["enroladinho", "Enroladinho de salsicha", "Salsicha enrolada em massa de pão, com gergelim por cima."],
];

export function Flavors() {
  const [open, setOpen] = useState("");
  return <section id="sabores" className="bt-flavors">
    <h2>10 sabores na área!</h2>
    <p>Oito fritos e dois assados. Toque na foto pra descobrir o recheio.</p>
    <div className="bt-tray">
      {flavors.map(([photo, name, description], i) =>
        <button key={photo} aria-expanded={open === photo} onClick={() => setOpen(open === photo ? "" : photo)}
          style={{ animationDelay: i * 45 + "ms" }}>
          <span className="bt-turn">
            <Photo name={photo} alt="" />
            <span aria-hidden={open !== photo}>{description}</span>
            {open === photo ? <X weight="bold" aria-hidden="true" /> : <Info weight="fill" aria-hidden="true" />}
          </span>
          {name}
        </button>
      )}
    </div>
    <Order label="Pedir na Mavelli" />
  </section>;
}
