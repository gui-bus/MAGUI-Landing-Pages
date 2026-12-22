import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { connection } from "next/server";
import { ProjectScrollReset } from "@/components/project-scroll-reset";
import { HomeHeader } from "@/components/home/header";
import { HomeFooter } from "@/components/home/footer";
import { HomeMotion } from "@/components/home/home-motion";
import { homeFonts } from "@/components/home/fonts";
import { featuredProjects, otherPortfolioProjects } from "@/components/home/portfolio-data";
import { buildDefaultMetadata, getRequestSiteUrl } from "@/lib/seo";
import { Catalog } from "./catalog";
import "@/components/home/home.css";
import "./catalog.css";

export async function generateMetadata(): Promise<Metadata> {
  const defaults = buildDefaultMetadata(await getRequestSiteUrl());
  const title = "MAGUI.studio | Todos os projetos";
  const description = "Explore o portfólio da MAGUI.studio e encontre landing pages, sites e portais por segmento e objetivo.";
  return {
    title, description,
    alternates: { canonical: "/projetos" },
    openGraph: { ...defaults.openGraph, title, description, url: "/projetos" },
  };
}

export default async function ProjectsPage() {
  await connection();
  return <main id="inicio" className="home-page mg-catalog"
    style={{ fontFamily: homeFonts.text, "--studio-display": homeFonts.display } as CSSProperties}>
    <ProjectScrollReset slug="projetos" />
    <HomeMotion />
    <HomeHeader catalog />
    <Catalog projects={[...featuredProjects, ...otherPortfolioProjects]} />
    <HomeFooter />
  </main>;
}
