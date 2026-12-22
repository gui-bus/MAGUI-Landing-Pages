import { ArrowDown, ArrowUpRight } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import Link from "next/link";
import { arcoImages } from "./data";
import { Action, Curve, Eyebrow } from "./ui";

export function ArcoHeroSection() {
  return (
    <section className="arc-hero">
      <Image src="/images/arco/encontro.webp" className="arc-face" fill unoptimized fetchPriority="high"
        loading="eager" alt="Mulher sorrindo para a câmera" />
      <div className="arc-intro">
        <Eyebrow>ARCO Odontologia</Eyebrow>
        <h1><span>Seu sorriso,</span><span><em>por inteiro.</em></span></h1>
        <p>Da primeira avaliação ao acompanhamento, um plano de cuidado que começa com uma conversa.</p>
        <div>
          <Action href="#agendar" />
          <Link href="#tratamentos">Tratamentos <ArrowDown size={18} /></Link>
        </div>
      </div>
      <Link className="arc-teaser" href="#clinica">
        <Image src={arcoImages.clinicRoom} width={96} height={68} sizes="96px" alt="" />
        Conheça a clínica <ArrowUpRight size={20} />
      </Link>
      <svg viewBox="0 0 900 480" className="arc-orbit" aria-hidden="true" fill="none">
        <path d="M12 382C211 584 815 346 904 10" stroke="currentColor" pathLength="1" />
        <path d="M-15 331C153 573 807 386 932 53" stroke="currentColor" pathLength="1" />
        <path fill="white" d="M0 -24 Q2 -2 24 0 Q2 2 0 24 Q-2 2 -24 0 Q-2 -2 0 -24" transform="translate(408 404)" />
      </svg>
      <Curve />
    </section>
  );
}
