import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "@phosphor-icons/react/ssr";
import { ScrollTopLink } from "../scroll-top-link";
import { arcoImages, arcoNav, directions } from "./data";

export function ArcoFooter() {
  return <footer className="arc-footer arc-dark">
    <div className="arc-info">
      <div>
        <Image src={arcoImages.logoWhite} alt="ARCO" width={848} height={207} sizes="240px" />
        <p>Atendimento<br />de segunda a sexta, das 8h às 19h.</p>
      </div>
      <nav aria-label="Clínica">
        <strong>Conheça a ARCO</strong>
        {arcoNav.slice(0,4).map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}
      </nav>
      <nav aria-label="Paciente">
        <strong>Para pacientes</strong>
        <Link href="#primeira-consulta">Primeira consulta</Link>
        <Link href="#depoimentos">Depoimentos</Link>
        <Link href="#duvidas">Dúvidas</Link>
        <Link href="#agendar">Agendamento</Link>
      </nav>
      <Link href={directions} className="arc-route" target="_blank" rel="noreferrer">
        <Image src={arcoImages.facade} alt="Entrada da ARCO Odontologia" width={1536} height={1024} sizes="320px" />
        <span>Como chegar <ArrowUpRight size={20} /></span>
      </Link>
    </div>
    <div className="arc-glass">
      <Image src="/images/arco/ondas.webp" alt="" fill sizes="100vw" />
      <Image className="arc-signature" src={arcoImages.logoWhite} alt="ARCO" width={848} height={207} sizes="82vw" unoptimized />
    </div>
    <div className="arc-credit">
      <span>© {new Date().getFullYear()} ARCO Odontologia</span>
      <span>Oferecido por <Link href="https://magui.studio" target="_blank" rel="noreferrer"><strong>MAGUI</strong>.studio</Link></span>
      <ScrollTopLink>Voltar ao topo <ArrowUp /></ScrollTopLink>
    </div>
  </footer>;
}
