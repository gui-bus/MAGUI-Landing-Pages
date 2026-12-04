import Image from "next/image";
import Link from "next/link";
import s from "./page.module.css";

const milestones = [
  { year: "2012", title: "O começo de uma vocação", text: "Primeiros atendimentos em Curitiba e uma certeza: ouvir bem faz toda a diferença na hora de encontrar um imóvel." },
  { year: "2018", title: "Um olhar cada vez mais autoral", text: "A experiência se transforma em curadoria, com foco em imóveis de alto padrão, arquitetura e qualidade de vida." },
  { year: "2022", title: "200 encontros com novos endereços", text: "A marca de 200 imóveis negociados consolida uma trajetória feita de acompanhamento próximo e relações de confiança." },
  { year: "Hoje", title: "A próxima história pode ser a sua", text: "Mais de 320 negociações e R$ 280 milhões em negócios. A mesma atenção pessoal, do primeiro encontro às chaves." },
];

export function HelenaCareerSection() {
  return <section id="trajetoria" className={s.storySection} aria-labelledby="helena-story-title">
    <div className={s.storyHeading}><div><p>Uma trajetória de boas escolhas</p><h2 id="helena-story-title">Os números contam.{" "}<br />As histórias ficam.</h2></div><p>Cada conquista carrega uma mudança de vida. É isso que dá sentido ao meu trabalho, há mais de uma década.</p></div>
    <figure className={s.storyPanorama}>
      <Image src="/images/helena-duarte/helena-atendimento.webp" alt="Helena Duarte em atendimento, analisando a planta de um imóvel em uma sala com vista para o jardim" fill sizes="(max-width: 700px) 100vw, 90vw" />
      <figcaption>Presença em cada detalhe.{" "}<br />Segurança em cada escolha.</figcaption>
    </figure>
    <ol className={s.storyMilestones}>{milestones.map(item => <li key={item.year}><span>{item.year}</span><h3>{item.title}</h3><p>{item.text}</p></li>)}</ol>
    <div className={s.storyClosing}><span>Conhecimento que se traduz em cuidado.</span><Link href="#contato" className={s.personalLink}>Vamos escrever o seu próximo capítulo<span aria-hidden="true">↗</span></Link></div>
  </section>;
}
