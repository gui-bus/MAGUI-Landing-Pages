import Image from "next/image";
import { formatAuroraArea, type AuroraResidence } from "./residences-data";

export function AuroraPlanDrawing({ plan }: {
  plan: AuroraResidence;
}) {
  return <div className="aurora-plan-image-surface">
    <Image
      src={`/images/aurora/planta-${plan.id}.png`}
      alt={`Planta humanizada da residência ${plan.name}, com ${plan.suites} e ${plan.outdoor.toLowerCase()}`}
      fill sizes="(max-width: 900px) 90vw, 58vw"
      loading="eager"
    />
    <div className="aurora-plan-annotations">
      {plan.metrics.map(metric => <span key={metric.label} className="aurora-plan-pin" style={{ left: `${metric.x}%`, top: `${metric.y}%` }}>
        <span>{metric.label}</span><strong>{formatAuroraArea(metric.area)}</strong>
      </span>)}
    </div>
  </div>;
}
