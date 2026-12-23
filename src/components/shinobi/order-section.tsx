import { Minus, Plus, WhatsappLogo } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import Link from "next/link";
import { flavors, price, products, shinobiWhatsappHref } from "./data";
import { ShinobiDialog } from "./dialog";

export function ShinobiOrderSection({ addKit }: { addKit: () => void }) {
  return (
    <div className="sn-pack">
      <figure>
        {flavors.map(item => (
          <Image key={item.slug} src={item.path + "/lata.webp"} width={1920} height={1080}
            alt={item.name} sizes="120px" />
        ))}
      </figure>
      <div>
        <h2>Kit degustação</h2>
        <p>Seis latas de 269 ml, uma de cada sabor. Toda a coleção Shinobi em uma caixa.</p>
        <button className="sn-cta" onClick={addKit}>
          <Plus weight="bold" size={20} /> Adicionar kit <span>{price(flavors.length)}</span>
        </button>
      </div>
    </div>
  );
}

type OrderProps = {
  amounts: number[];
  count: number;
  change: (index: number, delta: number) => void;
  close: () => void;
};

export function OrderPanel({ amounts, count, change, close }: OrderProps) {
  const summary = products.flatMap((f, i) => amounts[i] ? [`${amounts[i]} × ${f.name}`] : []);
  const subtotal = price(products.reduce((sum, product, i) => sum + product.cans * amounts[i], 0));
  const href = shinobiWhatsappHref + encodeURIComponent(`\n${summary.join("\n")}\nSubtotal: ${subtotal}. Pode confirmar a disponibilidade e o frete?`);
  return (
    <ShinobiDialog title="Meu pedido" close={close}>
      <div className="sn-items">
        {!count && <p>Seu pedido está vazio. Escolha um sabor ou experimente o kit.</p>}
        {products.map((f, i) => amounts[i] > 0 && (
          <div className="sn-row" key={f.name}>
            <div><strong>{f.name}</strong><br />{price(amounts[i] * f.cans)}</div>
            <button aria-label={`Diminuir quantidade de ${f.name}`} onClick={() => change(i, -1)}><Minus /></button>
            {amounts[i]}
            <button aria-label={`Aumentar quantidade de ${f.name}`} onClick={() => change(i, 1)}><Plus /></button>
          </div>
        ))}
        {count > 0 && (
          <>
            <div className="sn-bar" aria-live="polite">Subtotal <strong>{subtotal}</strong></div>
            <p>Confirme o frete e a disponibilidade pelo WhatsApp.</p>
            <Link href={href} target="_blank" rel="noopener noreferrer" className="sn-cta">
              <WhatsappLogo size={22} /> Pedir pelo WhatsApp
            </Link>
          </>
        )}
        <Link className="sn-zoom" href="#sabores" onClick={close}>Escolher sabores</Link>
      </div>
    </ShinobiDialog>
  );
}
