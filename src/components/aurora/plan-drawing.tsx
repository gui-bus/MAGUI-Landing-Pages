import Image from "next/image";
import { AuroraPlanOutline } from "./plan-outline";
import type { AuroraResidence } from "./residences-data";

export function AuroraPlanDrawing({ plan, active }: { plan: AuroraResidence; active: boolean }) {
  return <span className="au-plan" aria-hidden={!active}>
    <Image src={`/images/aurora/planta-${plan.id}-transparente.webp`}
      alt={`Planta ilustrativa da residência ${plan.name} com ${plan.suites} e ${plan.outdoor.toLowerCase()}`}
      fill sizes="(max-width:850px) 100vw, 55vw" />
    <AuroraPlanOutline plan={plan} />
  </span>;
}
