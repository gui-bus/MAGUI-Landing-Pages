import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { flowLink } from "./data";
import { Tide } from "./ui";

export function FlowExperienceSection() {
  return <section className="fl-store" id="loja">
    <Image src="/images/flow/store.webp" alt="Especialista da FLOW mostrando corais ao casal na loja de aquarismo" fill sizes="100vw" />
    <div className="fl-wrap">
      <h2>Veja de <em>perto.</em></h2>
      <p>Na loja, acompanhe os aquários em funcionamento, compare equipamentos e converse com a equipe sobre o espaço que você tem em casa.</p>
      <Link className="fl-btn" href={flowLink("Oi, FLOW! Quero visitar a loja. Podem me passar o endereço e os horários?")} target="_blank" rel="noopener noreferrer">Combinar uma visita <ArrowUpRight /></Link>
    </div>
    <Tide />
  </section>;
}
