import type { PortfolioProject } from "@/app/portfolio-projects";
import { visibleSections } from "@/components/sections/registry";
import { realProjects } from "./real-projects";

const portfolioProjects: PortfolioProject[] = visibleSections.map(
  (section) => ({
    description: section.description,
    goal: section.goal,
    image: section.cardImage ?? "/utils/placeholder.svg",
    index: section.index,
    industry: section.industry,
    projectType: section.projectType,
    slug: section.slug,
    tags: section.tags,
    title: section.title,
  }),
);
const featuredCoverBySlug: Record<string, string> = {
  powervet: "/utils/home-projects/previews/powervet-1280.webp",
  "arco-odontologia": "/utils/home-projects/previews/arco-1280.webp",
};
const featuredLocal = portfolioProjects
  .filter((project) => project.slug in featuredCoverBySlug)
  .map((project) => ({
    ...project,
    image: featuredCoverBySlug[project.slug] ?? project.image,
  }));

const priorityPortfolioOrder = [
  "helena-duarte",
  "vitta",
  "caio-nunes",
  "sayeg-beauty-studio",
  "aurora",
  "haven",
  "la-creme",
  "shinobi",
  "flow",
  "kroma",
  "step",
];
export const otherPortfolioProjects = portfolioProjects
  .filter((project) => !(project.slug in featuredCoverBySlug))
  .sort((a, b) => {
    const aIndex = priorityPortfolioOrder.indexOf(a.slug);
    const bIndex = priorityPortfolioOrder.indexOf(b.slug);
    if (aIndex !== -1 && bIndex !== -1) return aIndex - bIndex;
    if (aIndex !== -1) return -1;
    if (bIndex !== -1) return 1;
    return 0;
  });

export const featuredProjects = [...featuredLocal, ...realProjects];
