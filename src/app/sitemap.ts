import type { MetadataRoute } from "next";
import { visibleSections } from "@/components/sections/registry";
import { siteConfig } from "@/lib/seo";

const siteUrl = siteConfig.url;
const lastModified = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    { url: `${siteUrl}/projetos`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    ...visibleSections
      .filter((section) => section.slug !== "cazetv")
      .map((section) => ({
        url: `${siteUrl}/projetos/${section.slug}`,
        lastModified,
        changeFrequency: "monthly" as const,
        priority: 0.8,
        images: section.cardImage ? [`${siteUrl}${section.cardImage}`] : undefined,
      })),
  ];
}
