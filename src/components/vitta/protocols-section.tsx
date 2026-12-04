import Link from "next/link";
import { links, method } from "./data";
import { VittaProtocolSelector } from "./protocol-selector";

export function VittaProtocolsSection() {
  return (
    <>
      <section id="protocolos" className="vv-protocols vv-section">
        <div className="vv-section-index"><span>O que a sua pele precisa?</span><span>Explore as possibilidades</span></div>
        <h2 data-vv-heading>Um plano para a pele<br />que você tem hoje.</h2>
        <VittaProtocolSelector />
      </section>
      <section id="metodo" className="vv-method vv-section">
        <div className="vv-method-intro"><p className="vv-kicker">O método VITTA</p><h2 data-vv-heading>Cuidado não<br />é um evento.<br /> É um caminho.</h2><p>Da primeira conversa à rotina em casa, você entende cada escolha. A gente observa, acompanha e ajusta. Junto com você.</p><Link href={links.whatsapp} target="_blank" rel="noreferrer" className="vv-button vv-button-outline">Dar o primeiro passo <span aria-hidden="true">＋</span></Link><div className="vv-method-trace" aria-hidden="true"><span data-vv-method-progress /></div></div>
        <div className="vv-method-path">{method.map(([number, title, text]) => <article key={number} data-vv-step><span className="vv-step-number">{number}</span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
      </section>
    </>
  );
}
