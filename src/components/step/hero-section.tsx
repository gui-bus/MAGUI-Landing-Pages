import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowDown, SneakerMove } from "@phosphor-icons/react/dist/ssr";
import { stepWhatsappHref } from "./data";
import { StepHeader } from "./header";

export function StepHeroSection() {
  return (
    <section className="st-hero" id="inicio">
      <StepHeader />
      <div className="st-stage st-width">
        <div className="st-art">
          <Image src="/images/step/hero.webp" alt="Tênis branco e prata cercado por um arco de água" width={1536} height={1024} sizes="(max-width: 760px) 100vw, 64vw" preload />
          <Link className="st-seal" href="#resultado" aria-label="Ver antes e depois">
            <svg viewBox="0 0 120 120" aria-hidden>
              <defs><path id="st-loop" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1 -88 0" /></defs>
              <text><textPath href="#st-loop" textLength="275">ANTES E DEPOIS ✦ ANTES E DEPOIS ✦ </textPath></text>
            </svg>
            <SneakerMove weight="fill" />
          </Link>
        </div>
        <h1><span>De volta</span> <span>ao jogo.</span></h1>
        <div className="st-intro">
          <p>Limpeza e restauração de tênis para você voltar a usar seu par favorito.</p>
          <Link className="st-btn" href={stepWhatsappHref} target="_blank" rel="noopener noreferrer">Avaliar meu tênis <ArrowUpRight /></Link>
          <Link className="st-down" href="#posicionamento" aria-label="Conhecer serviços"><ArrowDown /></Link>
        </div>
      </div>
    </section>
  );
}
