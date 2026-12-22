import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowDownRight } from "@phosphor-icons/react/dist/ssr";
import { FlowHeader } from "./header";
import { Tide } from "./ui";

export function FlowHeroSection() {
  return <section id="inicio" className="fl-hero">
    <FlowHeader />
    <picture className="fl-scene">
      <source media="(max-width:760px)" srcSet="/images/flow/portrait.webp" />
      <Image src="/images/flow/reef.webp" alt="Peixe-palhaço sobre uma anêmona rosada" fill unoptimized loading="eager" fetchPriority="high" />
    </picture>
    <div className="fl-plankton" aria-hidden>
      {Array.from({length: 22}, (_, i) => <i key={i} style={{left: (i*37)%99+"%", animationDelay: -i*1.7+"s", animationDuration: 12+i%9+"s"}} />)}
    </div>
    <div className="fl-wrap fl-lead">
      <h1>Um oceano<br /><em>em casa.</em></h1>
      <p>Aquários marinhos, corais e orientação para cuidar do seu recife, da primeira montagem à rotina diária.</p>
      <Link className="fl-btn" href="#reefs">Encontrar meu aquário <ArrowDownRight /></Link>
    </div>
    <div className="fl-wrap fl-depth">
      <Link href="#volume"><ArrowDown /> Calcular o volume do aquário</Link>
      <span>Peixe-palhaço <i>Amphiprion ocellaris</i></span>
    </div>
    <Tide />
  </section>;
}
