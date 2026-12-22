import { ArrowUp, ArrowUpRight, WhatsappLogo } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import Link from "next/link";
import { ScrollTopLink } from "@/components/scroll-top-link";
import { shinobiBrand, shinobiNav, shinobiWhatsappHref } from "./data";

export function ShinobiFooter() {
  return (
    <footer className="sn-sign">
      <figure className="sn-gate">
        <Image src="/images/shinobi/gate.webp" alt="Samurai diante de um torii à beira do lago ao pôr do sol"
          width={1983} height={793} sizes="(max-width: 1760px) 100vw, 1760px" />
      </figure>
      <div className="sn-epilogue">
        <Link className="sn-signature" href="#inicio">
          <Image src={shinobiBrand.logo} width={847} height={400} alt="Shinobi" sizes="(max-width:740px) 72vw, 530px" />
        </Link>
        <nav aria-label="Explore a Shinobi">
          {shinobiNav.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        </nav>
        <Link className="sn-contact" href={shinobiWhatsappHref} target="_blank" rel="noopener noreferrer">
          <WhatsappLogo size={25} /> Falar com a Shinobi <ArrowUpRight size={20} />
        </Link>
      </div>
      <div className="sn-credit">
        <span>Oferecido por <Link href="https://magui.studio" target="_blank" rel="noopener noreferrer"><strong>MAGUI</strong>.studio</Link></span>
        <div aria-hidden="true"><span lang="ja">忍</span></div>
        <ScrollTopLink>Voltar ao topo <ArrowUp size={18} weight="bold" /></ScrollTopLink>
      </div>
    </footer>
  );
}
