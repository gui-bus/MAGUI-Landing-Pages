import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { ProjectScrollReset } from "@/components/project-scroll-reset";
import { HomeHeader } from "@/components/home/header";
import { HomeFooter } from "@/components/home/footer";
import { HomeMotion } from "@/components/home/home-motion";
import { homeFontClassName, homeFonts } from "@/components/home/fonts";
import { featuredProjects, otherPortfolioProjects } from "@/components/home/portfolio-data";
import { Catalog } from "@/app/projetos/catalog";
import { getProjectsByNiche, nicheMap, niches } from "@/lib/niches";
import {
  absoluteUrl,
  buildDefaultMetadata,
  createPortfolioJsonLd,
  getRequestSiteUrl,
  siteConfig,
} from "@/lib/seo";
import "@/components/home/home.css";
import "@/app/projetos/catalog.css";

interface NichePageProps {
  params: Promise<{ niche: string }>;
}

export function generateStaticParams() {
  return niches.map((niche) => ({ niche: niche.slug }));
}

export async function generateMetadata(props: NichePageProps): Promise<Metadata> {
  const { niche: slug } = await props.params;
  const niche = nicheMap[slug];
  if (!niche) {
    return {
      title: "MAGUI.studio | Página não encontrada",
      robots: { index: false, follow: false },
    };
  }

  const baseUrl = await getRequestSiteUrl();
  const defaults = buildDefaultMetadata(baseUrl);
  const canonicalUrl = absoluteUrl(`/${niche.slug}`, baseUrl);

  return {
    title: niche.seoTitle,
    description: niche.seoDescription,
    keywords: [
      ...siteConfig.keywords,
      niche.name,
      `landing page ${niche.name.toLowerCase()}`,
    ],
    alternates: { canonical: canonicalUrl },
    openGraph: {
      ...defaults.openGraph,
      title: niche.seoTitle,
      description: niche.seoDescription,
      url: canonicalUrl,
    },
    twitter: {
      ...defaults.twitter,
      title: niche.seoTitle,
      description: niche.seoDescription,
    },
  };
}

export default async function NichePage(props: NichePageProps) {
  const { niche: slug } = await props.params;
  const niche = nicheMap[slug];
  if (!niche) {
    notFound();
  }

  await connection();
  const baseUrl = await getRequestSiteUrl();
  const seoProjects = getProjectsByNiche(niche);
  const catalogProjects = [...featuredProjects, ...otherPortfolioProjects].filter(
    (project) => project.industry === niche.industry,
  );

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: siteConfig.name, item: absoluteUrl("/", baseUrl) },
      { "@type": "ListItem", position: 2, name: niche.name, item: absoluteUrl(`/${niche.slug}`, baseUrl) },
    ],
  };

  return (
    <main
      id="inicio"
      className={`home-page mg-catalog ${homeFontClassName}`}
      style={{ fontFamily: homeFonts.text, "--studio-display": homeFonts.display } as CSSProperties}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(createPortfolioJsonLd(seoProjects, baseUrl)),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ProjectScrollReset slug={niche.slug} />
      <HomeMotion />
      <HomeHeader catalog />
      <Catalog
        projects={catalogProjects}
        heading={niche.headline}
        emphasis={niche.emphasis}
        lockedIndustry={niche.industry}
      />
      <HomeFooter />
    </main>
  );
}
