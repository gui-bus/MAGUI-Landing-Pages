import { Compass, Waves, Fish, Drop } from "@phosphor-icons/react/dist/ssr";

const stages = [
  { icon: Compass, title: "Planejamento", text: "Você traz as medidas do espaço e suas referências. Juntos, definimos o tamanho do aquário e os equipamentos." },
  { icon: Waves, title: "Montagem", text: "Organizamos as rochas, instalamos a iluminação e a circulação e orientamos a ciclagem do sistema." },
  { icon: Fish, title: "Primeiros habitantes", text: "Depois de avaliar os testes da água, escolhemos espécies compatíveis e planejamos a introdução gradual." },
  { icon: Drop, title: "Rotina de cuidados", text: "Acompanhamos a evolução do aquário e ajudamos a ajustar a alimentação, os testes e a manutenção." },
];

export function FlowMethodSection() {
  return <section className="fl-method fl-wrap fl-space" id="metodo">
    <h2>Seu recife, <em>passo a passo.</em></h2>
    <ol>{stages.map(({ icon: Icon, title, text }) => <li key={title}>
      <Icon aria-hidden weight="light" /><h3>{title}</h3><p>{text}</p>
    </li>)}</ol>
  </section>;
}
