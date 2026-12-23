import { ArrowLeft, ArrowRight, Barcode, Minus, Plus, Tote } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import { flavors, price, type Flavor } from "./data";

type Props = {
  chosen: number;
  choose: (index: number) => void;
  add: (index: number, count: number) => void;
  inspect: (flavor: Flavor) => void;
};

function Purchase({ chosen, add, inspect }: Pick<Props, "chosen" | "add" | "inspect">) {
  const [count, setCount] = useState(1);
  return (
    <>
      <div className="sn-buy">
        <div className="sn-quantity" role="group" aria-label="Quantidade de latas">
          <button disabled={count === 1} aria-label="Diminuir quantidade" onClick={() => setCount(count - 1)}>
            <Minus size={16} weight="bold" />
          </button>
          <output>{count}</output>
          <button aria-label="Aumentar quantidade" onClick={() => setCount(count + 1)}>
            <Plus size={16} weight="bold" />
          </button>
        </div>
        <button className="sn-buy-button" onClick={() => { add(chosen, count); setCount(1); }}>
          <Tote size={21} weight="bold" /> Adicionar <span>{price(count)}</span>
        </button>
      </div>
      <button className="sn-read" onClick={() => inspect(flavors[chosen])}>
        <Barcode size={22} /> Ver rótulo e ingredientes
      </button>
    </>
  );
}

export function ShinobiFlavorsSection({ chosen, choose, add, inspect }: Props) {
  const flavor = flavors[chosen];
  const start = useRef<{ x: number; y: number } | null>(null);
  const move = (step: number) => choose((chosen + step + flavors.length) % flavors.length);

  return (
    <section id="sabores" className="sn-tasting" aria-label="Sabores Shinobi"
      style={{ "--fruit": flavor.accent } as CSSProperties}>
      <figure className="sn-stage"
        onTouchStart={event => {
          const touch = event.touches[0];
          start.current = { x: touch.clientX, y: touch.clientY };
        }}
        onTouchEnd={event => {
          if (!start.current) return;
          const touch = event.changedTouches[0];
          const dx = start.current.x - touch.clientX;
          if (Math.abs(dx) > Math.max(48, Math.abs(start.current.y - touch.clientY))) move(Math.sign(dx));
          start.current = null;
        }}>
        <div key={chosen} className="sn-product">
          <Image src={flavor.path + "/fundo.webp"} fill sizes="100vw" alt="" />
          <Image src={flavor.path + "/lata.webp"} width={1920} height={1080} sizes="(max-width: 760px) 85vw, 48vw"
            alt={`Lata de Shinobi de ${flavor.name}`} />
        </div>
        <button aria-label="Sabor anterior" onClick={() => move(-1)}><ArrowLeft size={24} /></button>
        <button aria-label="Próximo sabor" onClick={() => move(1)}><ArrowRight size={24} /></button>
      </figure>
      <div className="sn-selection">
        <div className="sn-counter">
          <span lang="ja">忍</span> Energético · 269 ml
          <b>{String(chosen + 1).padStart(2, "0")} <small>/ 06</small></b>
        </div>
        <div aria-live="polite" aria-atomic="true">
          <h2 key={chosen}>{flavor.name}</h2>
          <p>{flavor.description}</p>
        </div>
        <div className="sn-options" role="group" aria-label="Selecionar sabor">
          {flavors.map((item, i) => (
            <button key={item.slug} onClick={() => choose(i)} aria-label={item.name}
              title={item.name} aria-pressed={chosen === i} style={{ "--swatch": item.accent } as CSSProperties}>
              <Image src={item.path + "/lata.webp"} alt="" width={1920} height={1080} sizes="180px" />
            </button>
          ))}
        </div>
        <Purchase key={chosen} chosen={chosen} add={add} inspect={inspect} />
      </div>
    </section>
  );
}
