import Link from "next/link";
import { ArrowUp } from "@phosphor-icons/react/dist/ssr";
import { ScrollTopLink } from "@/components/scroll-top-link";
import { Brand } from "./brand";
import { nav } from "./data";

export function KromaFooter() {
  return <footer className="kr-footer">
    <div className="kr-wrap">
      <nav aria-label="Rodapé">
        {nav.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        <Link href="#consumo">Consumo</Link>
        <Link href="#duvidas">Dúvidas</Link>
        <Link href="#contato">Contato</Link>
      </nav>
      <Brand />
      <div className="kr-credits">
        <span>© {new Date().getFullYear()} KROMA</span>
        <span>Oferecido por <Link href="https://magui.studio" target="_blank" rel="noopener noreferrer"><strong>MAGUI.studio</strong></Link></span>
        <ScrollTopLink>Voltar ao topo <ArrowUp /></ScrollTopLink>
      </div>
    </div>
  </footer>;
}
