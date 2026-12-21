import Image from "next/image";
import { Ear, HandPalm, ChatCircleDots } from "@phosphor-icons/react/dist/ssr";

export function HavenComfort() {
  return (
    <section className="hn-comfort hn-wrap">
      <h2>O que deixa o corte mais confortável?</h2>
      <div className="hn-mosaic">
        <Image src="/images/haven/capa.webp" alt="Menina toca o tecido da capa antes do corte" width={1672} height={941} sizes="(max-width:760px) 90vw, 52vw" />
        <div><HandPalm /><h3>Toque</h3><p>Quer sentir o tecido da capa primeiro? Podemos mostrar os materiais e avisar antes de tocar no cabelo.</p></div>
        <div><Ear /><h3>Som</h3><p>Se o ruído da máquina incomoda, podemos testar o som à distância ou conversar sobre usar só a tesoura.</p></div>
        <Image src="/images/haven/abafador.webp" alt="Abafador de ruídos ao lado de uma toalha lilás" width={1672} height={941} sizes="(max-width:760px) 90vw, 30vw" />
        <div><ChatCircleDots /><h3>Comunicação</h3><p>Uma foto, uma mensagem ou um gesto também servem para dizer o que você quer ou pedir uma pausa.</p></div>
      </div>
    </section>
  );
}
