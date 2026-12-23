"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowCounterClockwise, MagnifyingGlass, SlidersHorizontal, SortAscending, X } from "@phosphor-icons/react";
import { ProjectGrid } from "@/app/portfolio-projects";
import type { FeaturedProject } from "@/app/featured-projects";

const icons: Record<string, string> = {
  "Gastronomia": "dining",
  "Imobiliário": "buildings",
  "Saúde": "health",
  "Serviços": "services",
  "Agendar atendimentos": "calendar",
  "Divulgar imóveis": "property",
  "Vender produtos": "bag",
  "Gerar orçamentos": "quote",
  "Publicar conteúdo": "editorial",
};

function FilterIcon({ label }: { label: string }) {
  return <svg width="24" height="24" viewBox="0 0 32 32" fill="none" stroke="currentColor"
    strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <use href={`/brand/magui-icons/portfolio.svg#${icons[label] ?? "all"}`} />
  </svg>;
}

const goals = [
  { label: "Agendar atendimentos", slugs: ["arco-odontologia", "powervet", "vitta", "haven", "sayeg-beauty-studio"] },
  { label: "Divulgar imóveis", slugs: ["aurora", "caio-nunes", "helena-duarte", "piramide-prime", "piramide-parque-una", "viverde-itaipava"] },
  { label: "Vender produtos", slugs: ["la-creme", "shinobi", "flow"] },
  { label: "Gerar orçamentos", slugs: ["kroma", "step", "flow"] },
  { label: "Publicar conteúdo", slugs: ["piramide-blog"] },
];

function normalize(value: string) {
  return value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

type CatalogProps = {
  projects: FeaturedProject[];
  heading?: string;
  emphasis?: string;
  lockedIndustry?: string;
};

export function Catalog({
  projects,
  heading = "Todos os",
  emphasis = "projetos.",
  lockedIndustry,
}: CatalogProps) {
  const [expanded, setExpanded] = useState(false);
  const params = useSearchParams();
  const industries = [...new Set(projects.map(p => p.industry))].sort((a,b) => a.localeCompare(b,"pt-BR"));
  const industry = lockedIndustry ?? industries.find(item => item === params.get("segmento"));
  const goal = goals.find(item => item.label === params.get("objetivo"));
  const alphabetical = params.has("az");
  const [query, setQuery] = useState(params.get("busca") ?? "");

  function update(key: string, value: string) {
    if (key === "busca") setQuery(value);
    const url = new URL(window.location.href);
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
    window.history.replaceState(null, "", url);
  }

  const terms = normalize(query.trim()).split(/\s+/);
  const results = projects.filter(p => {
    if (industry && p.industry !== industry) return false;
    if (goal && !goal.slugs.includes(p.slug)) return false;
    const text = normalize([p.title, p.slug, p.industry, p.projectType, p.description, p.goal, ...p.tags,
      ...goals.filter(g => g.slugs.includes(p.slug)).map(g => g.label)].join(" "));
    return terms.every(term => text.includes(term));
  });
  if (alphabetical) results.sort((a,b) => a.title.localeCompare(b.title, "pt-BR"));

  return <section id="projetos" aria-labelledby="catalog-title">
    <div className="mg-heading" data-home-reveal>
      <h1 id="catalog-title">{heading} <em>{emphasis}
        <svg className="mg-underline" viewBox="0 0 400 20" aria-hidden="true" preserveAspectRatio="none">
          <path pathLength="1" strokeWidth="2.6" d="M3 15 Q172 -4 396 9 Q257 7 68 18" />
        </svg>
      </em></h1>
      <div className="mg-search">
        <MagnifyingGlass />
        <input aria-label="Buscar projetos" placeholder="Buscar por nome ou palavra-chave" value={query}
          onChange={event => update("busca", event.target.value)} />
        {query && <button aria-label="Limpar busca" onClick={() => update("busca", "")}><X /></button>}
      </div>
    </div>
    <button className="mg-filter-toggle" aria-expanded={expanded} aria-controls="catalog-filters"
      onClick={() => setExpanded(!expanded)}>
      <SlidersHorizontal /> {expanded ? "Ocultar filtros" : "Filtrar projetos"}
      <span>{[industry, goal?.label].filter(Boolean).join(" · ")}</span>
    </button>
    <div id="catalog-filters" className="mg-filters" data-expanded={expanded}>
      {!lockedIndustry && (
        <div role="group" aria-label="Segmento">
          <strong>Segmento</strong>
          {["", ...industries].map(item =>
            <button key={item} aria-pressed={(industry ?? "") === item}
              onClick={() => update("segmento", item === industry ? "" : item)}><FilterIcon label={item} />{item || "Todos"}</button>)}
        </div>
      )}
      <div role="group" aria-label="Objetivo">
        <strong>Objetivo</strong>
        {["", ...goals.map(g => g.label)].map(item =>
          <button key={item} aria-pressed={(goal?.label ?? "") === item}
            onClick={() => update("objetivo", item === goal?.label ? "" : item)}><FilterIcon label={item} />{item || "Todos"}</button>)}
      </div>
    </div>
    <div className="mg-results">
      <strong role="status">{results.length} {results.length === 1 ? "projeto" : "projetos"}</strong>
      <button aria-pressed={alphabetical} onClick={() => update("az", alphabetical ? "" : "1")}><SortAscending />A–Z</button>
      {((!lockedIndustry && industry) || goal || alphabetical || query) &&
        <button onClick={() => { setQuery(""); window.history.replaceState(null, "", window.location.pathname); }}><ArrowCounterClockwise />Limpar filtros</button>}
    </div>
    {results.length ? <ProjectGrid projects={results} /> :
      <p className="mg-empty">Nenhum projeto encontrado. Tente outra busca ou remova um filtro.</p>}
  </section>;
}
