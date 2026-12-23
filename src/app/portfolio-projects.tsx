"use client";

import Image from "next/image";
import Link from "next/link";
import { hasPreview, ProjectCover } from "@/components/home/project-cover";
import { ArrowUpRight, ArrowRight } from "@phosphor-icons/react/ssr";

export type PortfolioProject = {
  description: string;
  goal: string;
  image: string;
  index: string;
  industry: string;
  projectType: string;
  slug: string;
  tags: string[];
  title: string;
};

export function PortfolioProjects({ projects }: { projects: PortfolioProject[] }) {
  return <section id="projetos" className="mg-archive" aria-labelledby="archive-title">
    <div className="mg-heading" data-home-reveal>
      <h2 id="archive-title">Portfólio <em>selecionado.</em></h2>
    </div>
    <ProjectGrid projects={projects} />
    <Link href="/projetos" className="mg-pill">Ver todos os projetos <ArrowRight /></Link>
  </section>;
}

export function ProjectGrid({ projects }: { projects: (PortfolioProject & { href?: string })[] }) {
  return <div className="mg-grid">
      {projects.map((project, index) => (
        <Link key={project.slug} className="mg-piece" href={project.href ?? `/projetos/${project.slug}`}
          target={project.href ? "_blank" : undefined} rel={project.href ? "noopener noreferrer" : undefined} aria-label={`Explorar projeto ${project.title}`}>
          <div className="mg-cover">
            <ProjectCover slug={project.slug} title={project.title} fallback={project.image} sizes="(max-width:760px) 90vw, 45vw" />
            <picture className="mg-phone">
              {hasPreview(project.slug) && (
                <source media="(max-width: 760px)" srcSet={`/utils/home-projects/previews/${project.slug}-phone.webp`} />
              )}
              <Image src={`/utils/home-projects/${project.slug}-mobile.webp`} unoptimized={project.slug === "piramide-prime"} width={390} height={800} alt=""
                sizes="(max-width:760px) 34vw, 16vw" loading={index < 6 ? "eager" : "lazy"} />
            </picture>
          </div>
          <h3>{project.title}</h3><span>{project.industry}</span><ArrowUpRight />
        </Link>
      ))}
    </div>;
}
