import Image from "next/image";

export function HavenBrandSection() {
  return (
    <section className="hn-brand hn-wrap" id="sobre">
      <svg className="hn-lock" viewBox="0 0 300 250" fill="none" aria-hidden="true">
        <path pathLength="1" d="M-20 95C66 218 241 163 203 95C160 18 40 200 284 235" />
      </svg>
      <svg className="hn-lock" viewBox="0 0 300 250" fill="none" aria-hidden="true">
        <path pathLength="1" d="M-10 200C70 210 253 50 180 42C106 34 115 166 277 156" />
      </svg>
      <h2>Antes da tesoura <span><Image src="/images/haven/materiais.webp" fill sizes="180px" alt="" /></span><br />
        vem a escuta.</h2>
      <p>O barulho da máquina, o toque da capa ou até a conversa durante o corte podem incomodar. Na Haven, você escolhe o que contar, combina um sinal de pausa e pode mudar de ideia a qualquer momento.</p>
    </section>
  );
}
