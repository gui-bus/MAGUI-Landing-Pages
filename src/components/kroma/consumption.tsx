import Link from "next/link";
import { useState } from "react";
import { ArrowDownRight } from "@phosphor-icons/react/dist/ssr";

type Props = { usage: string; onChange: (value: string) => void };

export function Consumption({ usage, onChange }: Props) {
  const monthly = Number(usage || 450);
  const [limit, setLimit] = useState(2000);
  const maximum = Math.max(limit, monthly);
  const format = new Intl.NumberFormat("pt-BR");
  return (
    <section className="kr-consumption" id="consumo">
      <div className="kr-wrap">
        <div>
          <h2>Um ano de <br />energia.</h2>
          <p>Deslize para ajustar a média mensal da sua conta de luz. A projeção considera 12 meses com o mesmo consumo.</p>
          <Link className="kr-btn" href="#contato" onClick={() => onChange(String(monthly))}>Usar na proposta <ArrowDownRight /></Link>
        </div>
        <div className="kr-meter">
          <label htmlFor="kr-month">Consumo mensal {usage ? "" : "(exemplo)"}<strong>{format.format(monthly)} kWh</strong></label>
          <input id="kr-month" type="range" min={0} max={maximum} value={monthly}
            aria-valuetext={format.format(monthly)+" kWh"}
            onChange={e => {
              setLimit(maximum);
              onChange(e.target.value);
            }}
            style={{backgroundSize: (100 * monthly / maximum)+"% 100%"}} />
          <span>Consumo anual estimado</span>
          <output htmlFor="kr-month">{format.format(monthly*12)} <small>kWh</small></output>
        </div>
      </div>
    </section>
  );
}
