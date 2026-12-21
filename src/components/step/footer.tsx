import Image from "next/image";
import Link from "next/link";
import { ArrowUp } from "@phosphor-icons/react/dist/ssr";
import { ScrollTopLink } from "@/components/scroll-top-link";
import { stepNav } from "./data";

export function StepFooter() {
  return (
    <footer className="st-footer">
      <div className="st-width">
        <nav aria-label="Rodapé">
          {stepNav.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}
          <Link href="#dicas">Dicas</Link>
          <Link href="#contato">Contato</Link>
        </nav>
        <Image src="/images/step/step-light.svg" alt="STEP" width={1458} height={369} />
        <div className="st-end">
          <span>© {new Date().getFullYear()} STEP</span>
          <span>Oferecido por <Link href="https://magui.studio" target="_blank" rel="noopener noreferrer"><strong>MAGUI.studio</strong></Link></span>
          <ScrollTopLink>Voltar ao topo <ArrowUp /></ScrollTopLink>
        </div>
      </div>
    </footer>
  );
}
