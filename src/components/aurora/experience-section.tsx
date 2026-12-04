import Image from "next/image";
import Link from "next/link";

const experiences = [
  ["Dias sem pressa", "Piscina em meio ao jardim, solário e um lounge para deixar a conversa acontecer."],
  ["Corpo em movimento", "Espaço para alongar, respirar e retomar o equilíbrio, perto da natureza."],
  ["Encontros que ficam", "Um espaço de convivência com cozinha de apoio para celebrar ao redor da mesa."],
];

export function AuroraExperienceSection() {
  return <section id="experiencias" className="aurora-experiences" aria-labelledby="aurora-experience-title">
    <div className="aurora-experience-photo"><Image src="/images/aurora/piscina.webp" alt="Piscina do Aurora com deck de madeira, espreguiçadeiras e paisagismo tropical" fill sizes="(max-width: 900px) 100vw, 55vw" /><div className="aurora-experience-curtain" aria-hidden="true" /></div>
    <div className="aurora-experience-copy"><p className="aurora-kicker">O privilégio de estar.</p><h2 id="aurora-experience-title">O melhor dos dias <br />não pede pressa.</h2><p>Há espaço para se movimentar. Há espaço para não fazer nada. A vida compartilhada no Aurora começa com a liberdade de escolher.</p><div className="aurora-experience-list">{experiences.map(([title, description]) => <div key={title}><span className="aurora-experience-rule" aria-hidden="true" /><h3>{title}</h3><p>{description}</p></div>)}</div><Link href="#galeria" className="aurora-text-link">Explore os ambientes</Link></div>
  </section>;
}
