import type { Metadata } from "next";
import type { CSSProperties } from "react";
import dynamic from "next/dynamic";
import { redirect } from "next/navigation";
import { PortfolioProjects } from "@/app/portfolio-projects";
import { featuredProjects, otherPortfolioProjects } from "@/components/home/portfolio-data";
import { FeaturedProjects } from "@/app/featured-projects";
import { HomeHeader } from "@/components/home/header";
import { HomeMotion } from "@/components/home/home-motion";
import { HeroSection, HeroNote } from "@/components/home/hero-section";
import { FaqSection } from "@/components/home/faq-section";
import { faqItems } from "@/components/home/faq-items";
import { HomeFooter } from "@/components/home/footer";
import { HomeScrollSpy } from "@/components/home/scroll-spy";
const Brief = dynamic(() => import("@/components/home/brief").then((m) => m.Brief));
import { ProcessSection } from "@/components/home/process-section";
import { Solutions } from "@/components/home/solutions";
// import { MavelliSection } from "@/components/home/mavelli-section";
import { homeFontClassName, homeFonts } from "@/components/home/fonts";
import { LoadingCurtain } from "@/components/loading-curtain";
import "@/components/home/home.css";
import { sectionMap, visibleSections } from "@/components/sections/registry";
import {
  absoluteUrl,
  buildProjectMetadata,
  createFaqJsonLd,
  createOrganizationJsonLd,
  createPortfolioJsonLd,
  createWebSiteJsonLd,
  getRequestSiteUrl,
  siteConfig,
} from "@/lib/seo";

interface HomePageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

function getActiveSlug(
  searchParams: Record<string, string | string[] | undefined>,
) {
  return typeof searchParams.project === "string"
    ? searchParams.project
    : typeof searchParams.section === "string"
      ? searchParams.section
      : undefined;
}

export async function generateMetadata(
  props: HomePageProps,
): Promise<Metadata> {
  const searchParams = await props.searchParams;
  const activeSlug = getActiveSlug(searchParams);
  const activeEntry = activeSlug ? sectionMap[activeSlug] : undefined;
  const baseUrl = await getRequestSiteUrl();

  if (!activeEntry) {
    return {
      title: siteConfig.title,
      description: siteConfig.description,
      keywords: [...siteConfig.keywords, "portfólio", "projetos web"],
      alternates: {
        canonical: absoluteUrl("/", baseUrl),
      },
    };
  }

  return buildProjectMetadata(activeEntry, baseUrl);
}

export default async function Home(props: HomePageProps) {
  const searchParams = await props.searchParams;
  const activeSlug = getActiveSlug(searchParams);
  const baseUrl = await getRequestSiteUrl();

  const activeEntry = activeSlug ? sectionMap[activeSlug] : undefined;

  if (activeEntry) {
    redirect(`/projetos/${activeEntry.slug}`);
  }

  return (
    <main id="inicio" className={`home-page ${homeFontClassName}`} style={{ fontFamily: homeFonts.text, "--studio-display": homeFonts.display } as CSSProperties}>
      <LoadingCurtain />
      <HomeMotion />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(createWebSiteJsonLd(baseUrl)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(createOrganizationJsonLd(baseUrl)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(createPortfolioJsonLd(visibleSections, baseUrl)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(createFaqJsonLd(faqItems)) }} />
      <div className="studio-intro">
        <HomeHeader />
        <HeroSection />
      </div>
      <HeroNote />
      <FeaturedProjects projects={featuredProjects} />
      <PortfolioProjects projects={otherPortfolioProjects.slice(0, 6)} />
      {/* <MavelliSection /> */}
      <Solutions />
      <ProcessSection />
      <FaqSection />
      <HomeFooter />
      <HomeScrollSpy />
      <Brief projects={[...featuredProjects, ...otherPortfolioProjects].map(project => ({
        title: project.title,
        description: project.description,
        href: "href" in project && typeof project.href === "string" ? project.href : `/projetos/${project.slug}`,
      }))} />
    </main>
  );
}
