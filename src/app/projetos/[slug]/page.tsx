import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, X } from "@phosphor-icons/react/dist/ssr";

import { ProjectScrollReset } from "@/components/project-scroll-reset";
import { ProjectWhatsappButton } from "@/components/project-whatsapp-button";
import { projectComponents } from "@/components/sections/project-components";
import {
  sectionMap,
  visibleSections,
} from "@/components/sections/registry";
import { getNicheByIndustry } from "@/lib/niches";
import {
  buildProjectMetadata,
  createBreadcrumbJsonLd,
  createProjectJsonLd,
  getRequestSiteUrl,
  sanitizeText,
} from "@/lib/seo";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return visibleSections.map((section) => ({ slug: section.slug }));
}

export async function generateMetadata(
  props: PageProps,
): Promise<Metadata> {
  const { slug } = await props.params;
  const entry = sectionMap[slug];
  const baseUrl = await getRequestSiteUrl();

  if (!entry || !entry.visible) {
    return {
      title: "MAGUI.studio | Projeto não encontrado",
      robots: { index: false, follow: false },
    };
  }

  return buildProjectMetadata(entry, baseUrl);
}

export default async function ProjectPage(props: PageProps) {
  const { slug } = await props.params;
  const entry = sectionMap[slug];
  const baseUrl = await getRequestSiteUrl();

  if (!entry || !entry.visible) {
    notFound();
  }

  const SectionComponent = projectComponents[entry.slug];
  const currentIndex = visibleSections.findIndex(
    (section) => section.slug === entry.slug,
  );
  const previousEntry =
    currentIndex >= 0
      ? visibleSections[
          (currentIndex - 1 + visibleSections.length) % visibleSections.length
        ]
      : null;
  const nextEntry =
    currentIndex >= 0
      ? visibleSections[(currentIndex + 1) % visibleSections.length]
      : null;
  const niche = getNicheByIndustry(entry.industry);
  const relatedProjects = visibleSections
    .filter((section) => section.industry === entry.industry && section.slug !== entry.slug)
    .slice(0, 3);

  return (
    <main className="bg-[var(--canvas)]">
      <ProjectScrollReset slug={entry.slug} />
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(createProjectJsonLd(entry, baseUrl)),
        }}
      />
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(createBreadcrumbJsonLd(entry, baseUrl)),
        }}
      />
      <SectionComponent />
      {relatedProjects.length > 0 && (
        <aside
          aria-label="Projetos relacionados"
          className="border-t border-black/10 bg-[#f6f5f1] px-6 py-12 pb-28 text-[#171817]"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#007fa5]">
                Mais em {entry.industry}
              </p>
              <h2 className="mt-1 text-xl font-semibold">
                Explore outros projetos da MAGUI.studio
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {relatedProjects.map((item) => (
                <Link
                  key={item.slug}
                  href={`/projetos/${item.slug}`}
                  className="rounded-full border border-black/15 bg-white px-4 py-2 text-sm font-semibold text-[#171817] transition-colors hover:border-[#008fb9] hover:text-[#008fb9]"
                >
                  {sanitizeText(item.title)}
                </Link>
              ))}
              {niche && (
                <Link
                  href={`/${niche.slug}`}
                  className="rounded-full bg-[#171817] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#008fb9]"
                >
                  Ver todos de {niche.industry}
                </Link>
              )}
            </div>
          </div>
        </aside>
      )}
      {entry.slug !== "cazetv" && (
        <ProjectWhatsappButton
          projectSlug={entry.slug}
          projectTitle={sanitizeText(entry.title)}
        />
      )}
      {previousEntry && nextEntry ? (
        <nav
          aria-label="Navegação entre projetos"
          className="fixed bottom-8 left-1/2 z-80 w-fit -translate-x-1/2"
        >
          <div className="flex w-fit items-center gap-1 rounded-lg border border-black/10 bg-white px-3 py-2 shadow-sm">
            <Link
              href={`/projetos/${previousEntry.slug}`}
              title={`Anterior: ${sanitizeText(previousEntry.title)}`}
              aria-label={`Projeto anterior: ${sanitizeText(previousEntry.title)}`}
              className="inline-flex size-7 items-center justify-center rounded-md text-black transition-colors hover:bg-neutral-50"
            >
              <ArrowLeft size={14} weight="bold" />
            </Link>

            <Link
              href={`/projetos/${nextEntry.slug}`}
              title={`Próximo: ${sanitizeText(nextEntry.title)}`}
              aria-label={`Próximo projeto: ${sanitizeText(nextEntry.title)}`}
              className="inline-flex size-7 items-center justify-center rounded-md text-black transition-colors hover:bg-neutral-50"
            >
              <ArrowRight size={14} weight="bold" />
            </Link>

            <span className="mx-2 h-4 w-px bg-black/10" aria-hidden="true" />

            <Link
              href="/"
              title="Voltar ao portfólio"
              aria-label="Voltar ao portfólio"
              className="inline-flex size-7 items-center justify-center rounded-md text-black transition-colors hover:bg-neutral-50 hover:text-red-500"
            >
              <X size={14} weight="bold" />
            </Link>
          </div>
        </nav>
      ) : null}
    </main>
  );
}
