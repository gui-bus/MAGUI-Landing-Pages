import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, Asterisk } from "@phosphor-icons/react/ssr";

export function HeroSection() {
  return <section className="studio-hero" aria-labelledby="home-title">
    <div className="studio-hero-copy">
      <p className="mg-label"><Asterisk weight="bold" />Estratégia, design e desenvolvimento</p>
      <h1 id="home-title"><span>Landing pages</span> <em>que convertem.
        <svg className="mg-underline" viewBox="0 0 400 20" aria-hidden="true" preserveAspectRatio="none">
          <path pathLength="1" strokeWidth="2.6" d="M3 15 Q172 -4 396 9 Q257 7 68 18" />
        </svg>
      </em></h1>
      <p className="mg-lead">Criamos páginas sob medida para transformar visitas em pedidos de orçamento, consultas agendadas e novas oportunidades de venda.</p>
      <div className="mg-actions">
        <Link href={`https://wa.me/5512981847553?text=${encodeURIComponent("Olá, MAGUI.studio! Gostaria de solicitar um orçamento para uma landing page.")}`} target="_blank" rel="noopener noreferrer" className="mg-pill">Pedir orçamento <ArrowUpRight /></Link>
        <Link href="#destaques">Ver projetos <ArrowDown /></Link>
      </div>
    </div>
    <div className="mg-art" aria-hidden="true">
      <div className="mg-wall">
        {[
          ["arco", "powervet", "parque-una", "blog"],
          ["vitta", "haven", "flow"]
        ].map((screens, column) => <div key={column}>
          {screens.map(name => <picture key={name}>
            <source media="(max-width: 760px)" srcSet={`/utils/home-projects/previews/${name}-${column ? 240 : 640}.webp`} />
            <Image src={column ? `/utils/home-projects/${name}-mobile.webp` : `/utils/home-projects/previews/${name}-1280.webp`}
              width={column ? 390 : 1280} height={column ? 800 : 670} alt=""
              sizes={column ? "24vw" : "(max-width:760px) 70vw, 41vw"}
              fetchPriority={name === "powervet" ? "high" : "auto"}
              loading={name === "powervet" ? "eager" : "lazy"} />
          </picture>)}
        </div>)}
      </div>
    </div>
  </section>;
}

const skills = ["Direção de arte", "Web design", "Desenvolvimento", "Landing pages", "Sites institucionais", "Design de interação"];

export function HeroNote() {
  const wave = "M-1560 88 C-1050 -72 -600 248 0 88 S960 248 1560 88 S2520 248 3120 88";
  return <div className="mg-strip">
    <span className="sr-only">{skills.join(", ")}</span>
    <svg viewBox="0 0 1440 180" aria-hidden="true">
      <path d={wave+" V205 H-1560Z"} fill="var(--paper)" />
      <path id="mg-wave" d={wave} stroke="var(--ink)" strokeWidth="74" fill="none" />
      <text fill="white" fontSize="25" dy="9">
        <textPath href="#mg-wave" startOffset="0">
          {[0,1,2].map(group => <tspan key={group} textLength="1580" lengthAdjust="spacingAndGlyphs">
            {skills.map((skill,i) => <tspan key={skill}>
              <tspan fill="#62d5ef">{"　✳　"}</tspan>
              <tspan className={i%2 ? "mg-script" : ""}>{skill}</tspan>
            </tspan>)}
          </tspan>)}
        </textPath>
      </text>
    </svg>
  </div>;
}
