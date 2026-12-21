import s from "./page.module.css";

const stages = [
  ["A conversa", "Qual trajeto você faz todo dia? Quanto pretende investir? Começamos pelo que precisa funcionar para você."],
  ["A seleção", "Você recebe uma lista curta, com plantas, valores e os pontos que merecem atenção em cada endereço."],
  ["A visita", "Abrimos as janelas, ouvimos a rua e conferimos a posição do sol. Também percorremos o entorno."],
  ["A proposta", "Comparo as condições com você, conduzo a negociação e acompanho a documentação até a entrega das chaves."],
];

export function HelenaProcessSection() {
  return (
    <section id="processo" className={`${s.section} ${s.process}`}>

      <div className={s.sectionHeading}>
        <div><p className={s.eyebrow}>Como funciona</p><h2>Da primeira conversa às <em>chaves.</em></h2></div>
        <p>Eu acompanho as quatro etapas da compra. Você escolhe quando seguir para a próxima.</p>
      </div>
      <div className={s.processGrid}>
        {stages.map(([title, text], index) => (
          <article key={title}>
            <span className={s.processLine} aria-hidden="true" />
            <span className={s.processMark}>0{index + 1}</span>
            <h3>{title}</h3><p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
