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
      {entry.slug !== "cazetv" && (
        <ProjectWhatsappButton
          projectSlug={entry.slug}
          projectTitle={sanitizeText(entry.title)}
        />
      )}
      {previousEntry && nextEntry ? (
        <nav
          aria-label="Navegação entre projetos"
          className="bg-white px-3 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] md:fixed md:bottom-8 md:left-1/2 md:z-80 md:w-fit md:-translate-x-1/2 md:bg-transparent md:p-0"
        >
          <div className="mx-auto flex items-center justify-between gap-1 bg-white text-xs font-semibold md:w-fit md:rounded-lg md:border md:border-black/10 md:px-3 md:py-2 md:shadow-sm">
            <Link
              href={`/projetos/${previousEntry.slug}`}
              title={`Anterior: ${sanitizeText(previousEntry.title)}`}
              className="inline-flex min-h-11 gap-1 md:size-7 md:min-h-0 items-center justify-center rounded-md text-black transition-colors hover:bg-neutral-50"
            >
              <ArrowLeft size={14} weight="bold" /> <span className="md:hidden">Anterior</span>
            </Link>

            <Link
              href={`/projetos/${nextEntry.slug}`}
              title={`Próximo: ${sanitizeText(nextEntry.title)}`}
              className="order-last inline-flex min-h-11 gap-1 md:order-none md:size-7 md:min-h-0 items-center justify-center rounded-md text-black transition-colors hover:bg-neutral-50"
            >
              <span className="md:hidden">Próximo</span> <ArrowRight size={14} weight="bold" />
            </Link>

            <span className="mx-2 hidden h-4 w-px md:block bg-black/10" aria-hidden="true" />

            <Link
              href="/"
              title="Voltar ao portfólio"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-black px-4 text-white transition-colors md:size-7 md:min-h-0 md:rounded-md md:bg-transparent md:p-0 md:text-black md:hover:bg-neutral-50 md:hover:text-red-500"
            >
              <X size={14} weight="bold" className="hidden md:block" /><span className="md:hidden">Portfólio</span>
            </Link>
          </div>
        </nav>
      ) : null}
    </main>
  );
}
