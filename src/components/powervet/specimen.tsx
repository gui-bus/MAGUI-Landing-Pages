import Image from "next/image";
import type { CSSProperties } from "react";

// The six illustrations share a single 3 × 2 transparent plate.
export function Specimen({ index }: { index: number }) {
  const style = { left: `-${(index % 3) * 100}%`, top: index < 3 ? "0" : "-100%" } as CSSProperties;
  return (
    <span className="pvt-specimen" data-index={index} aria-hidden="true">
      <Image src="/images/powervet/atlas.webp" style={style} width={1536} height={1024} sizes="540px" alt="" unoptimized />
    </span>
  );
}
