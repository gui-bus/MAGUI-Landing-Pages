import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, Star } from "@phosphor-icons/react/ssr";
import { assets } from "./data";

export function NachoHero() {
  return (
    <>
      <section className="nl-arena" aria-label="Nacho Libre">
        <div className="nl-print">
          <div className="nl-bill"><Star weight="fill" /> Taquería mexicana <Star weight="fill" /></div>
          <h1>
            <span className="sr-only">Nacho Libre</span>
            <svg viewBox="0 0 560 346" aria-hidden="true">
              <text x="8" y="160" textLength="541" lengthAdjust="spacingAndGlyphs">NACHO</text>
              <text x="8" y="333" textLength="541" lengthAdjust="spacingAndGlyphs">LIBRE</text>
            </svg>
          </h1>
          <p>Tacos na mão, salsa na mesa e um rodízio mexicano pra encarar com a sua turma.</p>
          <Link className="nl-ticket" href="#menu">Ver cardápio <ArrowDownRight weight="bold" /></Link>
        </div>
        <div className="nl-fighter">
          <Image src={assets + "luchador.webp"} width={1050} height={1312} sizes="(max-width: 760px) 92vw, 48vw" alt="Lutador mascarado com os punhos erguidos em um cartaz de lucha libre" preload />
        </div>
      </section>
      <div className="nl-ribbon" aria-hidden="true">
        {[0, 1, 2].map(n => <div key={n}>Tacos <i>✦</i> Burritos <i>✦</i> Quesadillas <i>✦</i> Nachos <i>✦</i> Churros <i>✦</i> Margarita <i>✦</i></div>)}
      </div>
    </>
  );
}
