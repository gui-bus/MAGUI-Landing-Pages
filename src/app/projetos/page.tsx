import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { connection } from "next/server";
import { ProjectScrollReset } from "@/components/project-scroll-reset";
import { HomeHeader } from "@/components/home/header";
import { HomeFooter } from "@/components/home/footer";
import { HomeMotion } from "@/components/home/home-motion";
import { homeFontClassName, homeFonts } from "@/components/home/fonts";
import { featuredProjects, otherPortfolioProjects } from "@/components/home/portfolio-data";
import {
  absoluteUrl,
  buildDefaultMetadata,
  createPortfolioJsonLd,
  getRequestSiteUrl,
} from "@/lib/seo";
import { visibleSections } from "@/components/sections/registry";
import { Catalog } from "./catalog";
import "@/components/home/home.css";
import "./catalog.css";

export async function generateMetadata(): Promise<Metadata> {
  const baseUrl = await getRequestSiteUrl();
  const defaults = buildDefaultMetadata(baseUrl);
  const title = "MAGUI.studio | Todos os projetos";
  const description = "Explore o portfólio da MAGUI.studio e encontre landing pages, sites e portais por segmento e objetivo.";
  const canonicalUrl = absoluteUrl("/projetos", baseUrl);
  return {
    title,
    description,
    alternates: { canonical: canonicalUrl },
    openGraph: { ...defaults.openGraph, title, description, url: canonicalUrl },
    twitter: { ...defaults.twitter, title, description },
  };
}

export default async function ProjectsPage() {
  await connection();
  const baseUrl = await getRequestSiteUrl();
  return <main id="inicio" className={`home-page mg-catalog ${homeFontClassName}`}
    style={{ fontFamily: homeFonts.text, "--studio-display": homeFonts.display } as CSSProperties}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(createPortfolioJsonLd(visibleSections, baseUrl)) }} />
    <ProjectScrollReset slug="projetos" />
    <HomeMotion />
    <HomeHeader catalog />
    <Catalog projects={[...featuredProjects, ...otherPortfolioProjects]} />
    <HomeFooter />
  </main>;
}
