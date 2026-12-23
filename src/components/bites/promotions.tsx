import Image from "next/image";
import { Snack } from "./experience-section";
import { Order } from "./ui";

export function Promotions() {
  return (
    <section className="bt-offers">
      <Image
        className="bt-backdrop"
        width={1024}
        height={1536}
        sizes="100vw"
        src="/images/bites/embalagens.webp"
        alt="Sacola da Bites e duas caixas laranja no balcão"
      />
      <Snack />
      <div id="promocoes" className="bt-deals">
        <h2>Promoções<br />da Bites</h2>
        <p>Escolha uma das duas ofertas</p>
        <div className="bt-options">
          <strong>50 salgados</strong>
          <span>ou</span>
          <strong>100 salgados</strong>
          <b>com Coca-Cola de 2 L</b>
        </div>
        <Order label="Ver ofertas na Mavelli" />
        <small>Consulte os sabores, os preços e a disponibilidade.</small>
      </div>
    </section>
  );
}
