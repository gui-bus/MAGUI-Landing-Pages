import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";

export function AuroraLocationSection() {
  return <section id="localizacao" className="au-coast">
    <div className="au-tide">
      <Image src="/images/aurora/praia.webp" fill sizes="100vw" alt="Praia de areia clara entre as ondas e a Mata Atlântica" />
      <h2>Camburi</h2>
    </div>
    <div className="au-map au-wrap">
      <p>Em São Sebastião, a Serra do Mar acompanha a curva da praia. Entre um mergulho e outro, Camburi convida a percorrer as ruas da vila e conhecer a cozinha do litoral paulista.</p>
      <Link className="au-btn" href="https://www.google.com/maps/search/?api=1&query=Camburi%2C+S%C3%A3o+Sebasti%C3%A3o%2C+SP" target="_blank" rel="noopener noreferrer">Ver Camburi no mapa <ArrowUpRight /></Link>
    </div>
  </section>;
}
