"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Asterisk } from "@phosphor-icons/react/ssr";
import type { PortfolioProject } from "@/app/portfolio-projects";
import { thumbnail } from "@/components/home/preview";

export type FeaturedProject = PortfolioProject & { href?: string; client?: string };

const highlights: Record<string, string> = {
  "piramide-parque-una": "O visitante conhece o bairro em vídeo, explora os empreendimentos e pode falar com a equipe de vendas sem sair da página.",
  "piramide-blog": "Quem pesquisa onde morar encontra guias e análises do mercado local. A equipe da imobiliária pode publicar novos conteúdos pelo painel editorial.",
  "piramide-prime": "Filtros de busca ajudam o comprador a comparar imóveis. Ao encontrar uma opção, ele pode pedir mais informações diretamente na página do imóvel.",
  "viverde-itaipava": "A galeria apresenta as casas e a vista da serra antes da visita presencial. Quem quer conhecer o condomínio pode falar com a equipe pela própria página.",
  powervet: "A clínica atende o meu animal? O guia de espécies responde à primeira dúvida do tutor e o formulário organiza as informações para pedir uma consulta pelo WhatsApp.",
  "arco-odontologia": "Ao escolher um tratamento, o paciente chega ao formulário com a opção já marcada. Basta indicar o dentista e o melhor horário para falar com a recepção.",
};

export function FeaturedProjects({ projects }: { projects: FeaturedProject[] }) {
  const [active, setActive] = useState(0);
  const touch = useRef({ x: 0, y: 0 });
  const stage = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const element = stage.current;
    const fill = progress.current;
    if (!element || !fill || projects.length < 2) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = fill.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
      { duration: 7500, fill: "both" });
    timer.pause();
    timer.onfinish = () => setActive(i => (i + 1) % projects.length);
    let visible = false;
    let focused = element.matches(":focus-within");
    function updateFocus(event: FocusEvent) {
      focused = event.type === "focusin";
      schedule();
    }
    function schedule() {
      if (visible && !document.hidden && !motion.matches && !focused) {
        timer.play();
      } else timer.pause();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    observer.observe(element);
    document.addEventListener("visibilitychange", schedule);
    motion.addEventListener("change", schedule);
    element.addEventListener("focusin", updateFocus);
    element.addEventListener("focusout", updateFocus);
    return () => {
      timer.cancel();
      observer.disconnect();
      document.removeEventListener("visibilitychange", schedule);
      motion.removeEventListener("change", schedule);
      element.removeEventListener("focusin", updateFocus);
      element.removeEventListener("focusout", updateFocus);
    };
  }, [active, projects.length]);
  const project = projects[active];
  if (!project) return null;
  function step(delta: number) {
    setActive(current => (current + delta + projects.length) % projects.length);
  }
  return <section id="destaques" className="mg-work" aria-labelledby="featured-title">
    <div className="mg-heading" data-home-reveal>
      <h2 id="featured-title">Projetos em <em>destaque.</em></h2>
      <div className="mg-controls">
        <span>0{active+1} / 0{projects.length}</span>
        <button onClick={() => step(-1)} aria-label="Projeto anterior"><ArrowLeft /></button>
        <button onClick={() => step(1)} aria-label="Próximo projeto"><ArrowRight /></button>
      </div>
    </div>
    <div ref={stage} className="mg-stage" data-site={project.slug}
      onTouchStart={e => {
        touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }}
      onTouchEnd={e => {
        const delta = touch.current.x - e.changedTouches[0].clientX;
        const vertical = touch.current.y - e.changedTouches[0].clientY;
        if (Math.abs(delta) > Math.max(60, Math.abs(vertical))) step(Math.sign(delta));
      }}>
      <div className="mg-backdrop" aria-hidden="true">
        <div className="mg-set">
          <Image fill sizes="(max-width: 760px) 100vw, 50vw" alt="" src="/utils/home-projects/responsivo.webp" />
          {project.slug !== "powervet" && <>
            <div className="mg-laptop" key={project.slug}>
              <Image src={project.image} fill sizes="(max-width: 760px) 54vw, 36vw" alt="" />
            </div>
            <div className="mg-handset" key={project.slug+"-mobile"}>
              <Image src={`/utils/home-projects/${project.slug}-mobile.webp`}
                unoptimized={project.slug === "piramide-prime"}
                fill sizes="(max-width: 760px) 18vw, 12vw" alt="" />
            </div>
          </>}
        </div>
      </div>
      {projects.map((item, i) => (
        <Link className="mg-case" key={item.slug} aria-hidden={i !== active}
          aria-label={`Visitar projeto ${item.title}`}
          href={item.href ?? `/projetos/${item.slug}`} target={item.href ? "_blank" : undefined}
          rel={item.href ? "noopener noreferrer" : undefined}>
          <div>
            <p className="mg-label"><Asterisk weight="bold" />{item.industry}</p>
            <h3>{item.title}</h3>
            <p>{highlights[item.slug] ?? item.description}</p>
            <span className="mg-pill">Visitar projeto <ArrowUpRight /></span>
          </div>
        </Link>
      ))}
      <div className="mg-timing" aria-hidden="true">
        {projects.map((item, i) => (
          <span key={item.slug}>{active === i && <span ref={progress} />}</span>
        ))}
      </div>
    </div>
    <div className="mg-film" aria-label="Escolher projeto">
      {projects.map((item,i) => <button key={item.slug} aria-pressed={active === i} onClick={() => setActive(i)}>
        <Image src={thumbnail(item.image)} alt="" width={400} height={226} sizes="(max-width:760px) 45vw, 14vw" />
        <span>{item.title}</span>
      </button>)}
    </div>
  </section>;
}
