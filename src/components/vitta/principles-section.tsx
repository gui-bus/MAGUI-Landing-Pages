import { principles } from "./data";

export function VittaPrinciplesSection() {
  return (
    <section className="vv-principles vv-section" aria-label="Nossos princípios de cuidado">
      <div className="vv-principles-top"><span className="vv-principles-mark" aria-hidden="true">✳</span><p>O que não muda,<br />mesmo quando tudo muda.</p></div>
      <h2 data-vv-heading>Seu rosto não precisa<br />de outra identidade.</h2>
      <div className="vv-principle-grid">{principles.map(({title, text}) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
      <p className="vv-principles-signoff">A nossa melhor versão do cuidado é aquela em que você se reconhece.</p>
    </section>
  );
}
