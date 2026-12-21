import Link from "next/link";
import Image from "next/image";
import { ArrowUp } from "@phosphor-icons/react/dist/ssr";
import { ScrollTopLink } from "@/components/scroll-top-link";
import { havenNav } from "./data";
import { HavenMotionToggle } from "./motion-toggle";

export function HavenFooter() {
  return (
    <footer className="hn-footer">
      <div className="hn-wrap">
        <div className="hn-foot-row">
          <nav aria-label="Rodapé">{havenNav.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}</nav>
          <HavenMotionToggle />
        </div>
        <Image src="/images/haven/haven-light.svg" alt="Haven" width={355} height={91} sizes="90vw" />
        <div className="hn-foot-row">
          <span>© {new Date().getFullYear()} Haven</span>
          <span>Oferecido por <Link href="https://magui.studio" target="_blank" rel="noopener noreferrer"><strong>MAGUI.studio</strong></Link></span>
          <ScrollTopLink className="hn-back-top">Voltar ao topo <ArrowUp /></ScrollTopLink>
        </div>
      </div>
    </footer>
  );
}
