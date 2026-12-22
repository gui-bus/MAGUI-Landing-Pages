import Image from "next/image";

const steps = [
  ["Análise do consumo", "Com a conta de luz e a localização do imóvel, estudamos o consumo ao longo do ano e o espaço disponível."],
  ["Projeto e proposta", "A equipe verifica a incidência solar e as condições da cobertura. Você recebe a configuração indicada, os custos e o prazo previsto."],
  ["Instalação e conexão", "Com o projeto aprovado, fazemos a montagem, os testes e o acompanhamento do processo junto à distribuidora."],
  ["Acompanhamento", "Apresentamos o painel de monitoramento e mostramos como conferir a geração e identificar variações."],
];

export function KromaProcessSection() {
  return <section id="processo" className="kr-process kr-wrap kr-space">
    <div className="kr-portrait">
      <Image src="/images/kroma/engineer.webp" alt="Técnica avaliando painéis solares com um tablet" fill sizes="(max-width: 760px) 90vw, 43vw" />
    </div>
    <div><h2>Da conta de luz<br />à geração.</h2>
      <ol>{steps.map(([name, text], i) => <li key={name}>
        <span>0{i+1}</span><div><h3>{name}</h3><p>{text}</p></div>
      </li>)}</ol>
    </div>
  </section>;
}
