import Image from "next/image";
import { assets, dishes } from "./data";

const kitchen = [
  ["A prensa", "A massa de milho ganha forma entre as chapas da prensa. A tortilha precisa dobrar sem partir."],
  ["A chapa", "A carne chia na chapa quente. É ali que as pontas ficam tostadas e o centro continua suculento."],
  ["A salsa", "Tomate, pimenta e coentro entram nos molhos que preparamos na casa. O limão dá o toque final."],
];

export function Kitchen() {
  return (
    <section className="nl-kitchen" id="cozinha">
      <h2 className="nl-reveal">Fora do ringue</h2>
      <p>Nos bastidores da cozinha</p>
      <div>{kitchen.map(([title, copy], i) => (
        <figure className="nl-reveal" key={title}>
          <Image src={assets + "cozinha-" + i + ".webp"} width={502} height={1024} alt={title} />
          <figcaption><h3>{title}</h3><p>{copy}</p></figcaption>
        </figure>
      ))}</div>
    </section>
  );
}

export function Encore() {
  return (
    <section className="nl-encore">
      <h2 className="nl-reveal">Última rodada</h2>
      <div>{dishes.slice(4).map(({ id, name, text }) => (
        <article key={id} className="nl-reveal">
          <Image src={assets + "ring-" + id + ".webp"} width={506} height={506} alt={name} />
          <div><h3>{name}</h3><p>{text}</p>{id === "margarita" && <small>Somente para maiores de 18 anos.</small>}</div>
        </article>
      ))}</div>
    </section>
  );
}
