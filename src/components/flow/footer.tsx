import Link from "next/link";
import { ArrowUp } from "@phosphor-icons/react/dist/ssr";
import { ScrollTopLink } from "@/components/scroll-top-link";
import { flowNav } from "./data";
import { FlowLogo } from "./ui";

export function FlowFooter() {
  return <footer className="fl-footer">
    <div className="fl-wrap">
      <nav aria-label="Rodapé">
        {flowNav.map(([name, href]) => <Link key={href} href={href}>{name}</Link>)}
        <Link href="#volume">Calculadora</Link>
        <Link href="#cuidados">Cuidados</Link>
        <Link href="#duvidas">Dúvidas</Link>
        <Link href="#contato">Contato</Link>
      </nav>
      <FlowLogo />
      <div className="fl-credits">
        <span>© {new Date().getFullYear()} FLOW</span>
        <span>Oferecido por <Link href="https://magui.studio" target="_blank" rel="noopener noreferrer"><strong>MAGUI.studio</strong></Link></span>
        <ScrollTopLink>Voltar ao topo <ArrowUp /></ScrollTopLink>
      </div>
    </div>
  </footer>;
}
