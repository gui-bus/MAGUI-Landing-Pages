import type { MetadataRoute } from "next";
import { visibleSections } from "@/components/sections/registry";
import { niches } from "@/lib/niches";
import { absoluteUrl, siteConfig } from "@/lib/seo";

const siteUrl = siteConfig.url;
const lastModified = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl("/", siteUrl),
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: absoluteUrl("/projetos", siteUrl),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...niches.map((niche) => ({
      url: absoluteUrl(`/${niche.slug}`, siteUrl),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...visibleSections
      .filter((section) => section.slug !== "cazetv")
      .map((section) => ({
        url: absoluteUrl(`/projetos/${section.slug}`, siteUrl),
        lastModified,
        changeFrequency: "monthly" as const,
        priority: 0.8,
        images: section.cardImage ? [absoluteUrl(section.cardImage, siteUrl)] : undefined,
      })),
  ];
}
