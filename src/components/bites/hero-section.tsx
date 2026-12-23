import Image from "next/image";
import Link from "next/link";
import { ArrowDown, Fire } from "@phosphor-icons/react/ssr";
import { Order } from "./ui";

export function Hero() {
  return <section className="bt-hero">
    <div>
      <h1><span>Fritos e</span><span>assados!</span></h1>
      <p>Na Bites são 10 sabores de mini salgadinhos. Tem fritura na hora, fornada quentinha e encomenda pra festa.</p>
      <div className="bt-actions"><Order label="Pedir agora" /><Link href="#sabores">Ver sabores <ArrowDown /></Link></div>
    </div>
    <figure>
      <Image src="/images/bites/hero.webp" alt="Bolinha de queijo aberta entre coxinhas douradas" width={1254} height={1254} sizes="(max-width:700px) 100vw, 55vw" preload />
      <figcaption><Fire weight="fill" /> Saiu da<br/>fritadeira!</figcaption>
    </figure>
  </section>;
}

export function Ribbon() {
  return <div className="bt-ribbon" aria-hidden="true"><div>{[0,1].map(i =>
    <span key={i}>Mini coxinha ✳ Bolinha de queijo ✳ Quibe ✳ Risole ✳ Croquete ✳ Pastel ✳ Bacalhau ✳ Mandioca ✳ Esfiha ✳ Enroladinho ✳ </span>
  )}</div></div>;
}
