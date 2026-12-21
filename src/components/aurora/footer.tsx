import Link from "next/link";
import Image from "next/image";
import { ArrowUp, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { ScrollTopLink } from "@/components/scroll-top-link";
import { auroraContact, auroraNav } from "./data";
import { AuroraWave } from "./wave";

export function AuroraFooter() {
  return <footer className="au-footer">
    <AuroraWave />
    <Image className="au-horizon" src="/images/aurora/alto.webp" alt="" fill sizes="100vw" />
    <div className="au-wrap">
      <div className="au-foot-head">
        <p>Camburi<br /><span>São Sebastião, SP</span></p>
        <nav aria-label="Rodapé">{auroraNav.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}</nav>
        <Link className="au-btn" href={auroraContact()} target="_blank" rel="noopener noreferrer">Fale conosco <ArrowUpRight /></Link>
      </div>
      <Image className="au-signature" src="/images/aurora/aurora-luz.svg" alt="Aurora" width={782} height={116} sizes="90vw" />
      <div className="au-credits">
        <span>© {new Date().getFullYear()} Aurora Camburi</span>
        <span>Oferecido por <Link href="https://magui.studio" target="_blank" rel="noopener noreferrer">MAGUI.studio</Link></span>
        <ScrollTopLink>Voltar ao topo <ArrowUp /></ScrollTopLink>
      </div>
    </div>
  </footer>;
}
