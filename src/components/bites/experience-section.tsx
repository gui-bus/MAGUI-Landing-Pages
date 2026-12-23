import Link from "next/link";
import { ArrowDown } from "@phosphor-icons/react/ssr";
import { Order, Photo } from "./ui";

export function Kitchen() {
  return <section className="bt-split bt-kitchen">
    <figure><Photo name="pastel" alt="Pastel aberto com massa crocante" /></figure>
    <div><h2>Escuta esse<br/>crec!</h2>
      <p>O segredo do pastel está nas bolhinhas da massa. A gente frita em pequenas levas, até as bordas ficarem douradas e a primeira mordida fazer barulho.</p>
    </div>
  </section>;
}

export function Snack() {
  return <section className="bt-snack">
    <h2>Tem cinco minutinhos?</h2>
    <p>Uma pausa no trabalho, um lanche depois da aula ou uma desculpa pra dividir uma porção.</p>
    <div>
      <Photo name="molho" alt="Coxinha mergulhada no molho" />
      <Photo name="mordida" alt="Cliente prestes a dar a primeira mordida na coxinha" />
      <Photo name="cone" alt="Cone de bolinhas de queijo" />
    </div>
    <Order label="Pedir uma porção" />
  </section>;
}

export function Party() {
  return <section className="bt-party" id="encomendas">
    <div className="bt-party-head">
      <h2>Hoje vai ter festa!</h2>
      <p>Do bolinho no escritório à festa de aniversário, dá pra pedir por cento. Veja os sabores e consulte a disponibilidade para a sua data na Mavelli.</p>
      <Link className="bt-order" href="#calculadora">Calcular quantidade <ArrowDown weight="bold" /></Link>
    </div>
    <div className="bt-party-spread">
      <figure className="bt-party-wide">
        <Photo name="festa" alt="Amigos dividindo uma bandeja de salgadinhos" />
      </figure>
      <figure className="bt-party-side">
        <Photo name="caixa" alt="Caixa de salgadinhos para festa" />
      </figure>
    </div>
  </section>;
}

const steps = [
  { num: "01", title: "Abra a Mavelli", text: "Toque em “Fazer pedido” e procure a Bites." },
  { num: "02", title: "Escolha os sabores", text: "Veja o cardápio e selecione a quantidade que você quer." },
  { num: "03", title: "Confira e confirme", text: "Revise os itens, o horário e o valor antes de finalizar na Mavelli." },
];

export function Guide() {
  return <section className="bt-guide">
    <div className="bt-guide-top">
      <h2>Como pedir?</h2>
      <Order />
    </div>
    <ol className="bt-timeline">
      {steps.map(({ num, title, text }) => (
        <li key={num}>
          <span className="bt-timeline-num" aria-hidden="true">{num}</span>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ol>
  </section>;
}

const answers = [
  ["Posso pedir para agora?", "Sim! Confira na Mavelli se a Bites está recebendo pedidos e veja a previsão de preparo."],
  ["Como encomendo para uma festa?", "Calcule a quantidade aqui na página e abra a Mavelli. Confira os prazos e a disponibilidade para a data da festa antes de fechar o pedido."],
  ["Quanto custa o cento?", "Os preços atualizados e as opções de sabores estão no cardápio da Bites na Mavelli."],
  ["A Bites entrega no meu bairro?", "Informe seu endereço na Mavelli para consultar a área de entrega, o prazo e a taxa."],
];

export function Questions() {
  return <section id="duvidas" className="bt-split bt-faq">
    <h2>Ficou com<br/>dúvida?</h2>
    <div>{answers.map(([q,a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
  </section>;
}
