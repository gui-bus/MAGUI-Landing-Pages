import Image from "next/image";
import { vittaAssetVersion } from "@/components/vitta/asset-version";
import { logoFont } from "@/components/la-creme/fonts";
import covers from "./portrait-covers.json";

export function hasPreview(slug: string) {
  const cover = covers[slug as keyof typeof covers];
  return cover && "preview" in cover && cover.preview;
}

export function ProjectCover({ slug, title, fallback, sizes = "(max-width: 760px) 82vw, 31vw" }: { slug: string; title: string; fallback: string; sizes?: string }) {
  const cover = covers[slug as keyof typeof covers];
  const position = cover && "position" in cover ? cover.position : "centre";
  const assetVersion = slug === "vitta" ? `?v=${vittaAssetVersion}` : "";
  const preview = hasPreview(slug);
  return (
    <>
      <Image
        src={preview ? `/utils/home-projects/previews/${slug}-cover.webp`
          : cover ? `/images/${cover.directory}/${cover.photo}${assetVersion}` : fallback}
        style={{ objectPosition: position === "east" ? "right center" : position === "west" ? "left center" : "center" }}
        alt={`Projeto ${title}`}
        fill
        sizes={sizes}
      />
      <span className="studio-project-cover-shade" aria-hidden="true" />
      {cover && (
        <span className="studio-project-cover-brand" data-cover-project={slug} aria-hidden="true">
          {cover.logo?.endsWith(".svg") && slug !== "caio-nunes" ? (
            <Image src={`/images/${cover.directory}/${cover.logo}${assetVersion}`} alt="" fill sizes="(max-width: 760px) 62vw, 24vw" />
          ) : cover.logo ? (
            <Image src={`/images/${cover.directory}/project-cover-mark.webp`} alt="" fill sizes="(max-width: 760px) 62vw, 24vw" />
          ) : (
            <span className={`${logoFont.className} studio-project-cover-lacreme`}>La Crème</span>
          )}
        </span>
      )}
    </>
  );
}
