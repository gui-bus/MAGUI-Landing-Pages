import Image from "next/image";
import Link from "next/link";

export function AuroraLocationSection() {
  return <section id="localizacao" className="aurora-location" aria-labelledby="aurora-location-title">
    <div className="aurora-location-image"><Image src="/images/aurora/camburi.webp" alt="Encontro entre praia e Mata Atlântica no litoral norte paulista" fill sizes="(max-width: 900px) 100vw, 58vw" /></div>
    <div className="aurora-location-copy"><p className="aurora-kicker">Camburi, São Sebastião.</p><h2 id="aurora-location-title">Perto do mar. <br />Longe do óbvio.</h2><p>O verde da serra, os caminhos da praia, a mesa de um bom restaurante. Camburi inspira uma vida que acontece do lado de fora, sem deixar o conforto para depois.</p><p>É nesse encontro entre natureza e vida local que o Aurora se encontra: um lugar para chegar, desacelerar e pertencer.</p><div className="aurora-location-tags"><span>Mar e Mata Atlântica</span><span>Gastronomia local</span><span>Vida ao ar livre</span></div><Link href="https://www.google.com/maps/search/?api=1&query=Camburi%2C+S%C3%A3o+Sebasti%C3%A3o%2C+SP" target="_blank" rel="noopener noreferrer" className="aurora-text-link">Explore Camburi no mapa</Link></div>
  </section>;
}
