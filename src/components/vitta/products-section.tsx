import Image from "next/image";
import Link from "next/link";
import { images, links, products } from "./data";

export function VittaProductsSection() {
  return (
    <section id="produtos" className="vv-products vv-section">
      <div className="vv-section-index"><span>Da clínica para a vida</span><span>Home care VITTA</span></div>
      <div className="vv-products-layout"><div className="vv-products-copy"><h2 data-vv-heading>Todo dia<br />conta.</h2><p>O cuidado não termina na porta da clínica. Continua no que você faz pela sua pele todos os dias.</p><p>Produtos disponíveis na VITTA, com indicação individual e uma rotina que cabe na sua vida.</p><Link href={links.whatsapp} target="_blank" rel="noreferrer" className="vv-button">Encontrar meu cuidado diário <span aria-hidden="true">＋</span></Link></div>
        <div className="vv-products-stage"><div className="vv-products-photo" data-vv-photo><Image src={images.products} fill sizes="(max-width: 760px) 90vw, 45vw" alt="Produtos de cuidado diário com a pele disponíveis na VITTA" className="vv-image" /></div><div className="vv-product-sticker">Sua rotina.<br />Seu ritmo.</div></div></div>
      <div className="vv-products-routine">{products.map(product => <details key={product.title}><summary>{product.title}<span aria-hidden="true">＋</span></summary><p>{product.text}</p></details>)}</div>
    </section>
  );
}
