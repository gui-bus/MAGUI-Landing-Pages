import Image from "next/image";
import Link from "next/link";
import { ScrollTopLink } from "@/components/scroll-top-link";
import { auroraNav } from "./data";

export function AuroraFooter() {
  return <footer className="aurora-footer"><div className="aurora-container"><div className="aurora-footer-main"><div><Link href="#aurora-inicio" aria-label="Aurora, início"><Image src="/images/aurora/logo-light-a0c7b2b1dc.svg" alt="Aurora" width={286} height={75} /></Link><p>Um novo jeito de habitar o litoral.</p></div><nav aria-label="Navegação do rodapé">{auroraNav.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}<Link href="#galeria">Galeria</Link></nav><div className="aurora-footer-place"><span>Camburi</span><p>São Sebastião <br />Litoral norte de São Paulo</p></div></div><div className="aurora-footer-bottom"><p>© {new Date().getFullYear()} Aurora</p><div><span>Oferecido por <Link href="https://magui.studio" target="_blank" rel="noopener noreferrer">MAGUI.studio</Link></span><ScrollTopLink targetId="aurora-inicio">Voltar ao topo</ScrollTopLink></div></div></div></footer>;
}
