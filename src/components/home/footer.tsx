import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, Asterisk, InstagramLogo, LinkedinLogo } from "@phosphor-icons/react/ssr";
import { ScrollTopLink } from "@/components/scroll-top-link";
import { OpenZoeButton } from "./brief";

export function HomeFooter() {
  return <footer className="mg-footer" id="contato" aria-labelledby="footer-title">
    <div className="mg-invite">
      <div data-home-reveal>
        <p className="mg-label"><Asterisk weight="bold" />Contato</p>
        <h2 id="footer-title">Vamos criar <em>juntos?</em></h2>
        <p>Conte sua ideia e vamos pensar no melhor formato para a sua página.</p>
        <div className="mg-invite-actions">
          <OpenZoeButton />
          <Link href="mailto:contato@magui.studio">contato@magui.studio <ArrowUpRight /></Link>
        </div>
      </div>
      <svg className="mg-lines" viewBox="0 -110 1100 520" preserveAspectRatio="none" fill="none" aria-hidden="true">
        {Array.from({length: 39}, (_, i) =>
          <path key={i} d={`M0 ${65+i*5} C340 ${-110+i*12} 410 ${590-i*13} 740 ${210-i*3} S1010 50 1100 100`} />
        )}
      </svg>
    </div>
    <nav aria-label="Navegação do rodapé">
      <Link href="/">Início</Link>
      <Link href="/#destaques">Destaques</Link>
      <Link href="/projetos">Portfólio</Link>
      <Link href="/#solucoes">Soluções</Link>
      <Link href="/#processo">Processo</Link>
      <Link href="/#faq">Dúvidas</Link>
    </nav>
    <div className="mg-signature"><Image src="/utils/logo.svg" width={499} height={55} alt="MAGUI.studio" sizes="90vw" /></div>
    <div className="mg-base">
      <div className="mg-social">
        <Link href="https://www.instagram.com/_magui.studio" aria-label="Instagram" target="_blank" rel="noopener noreferrer"><InstagramLogo /> <span>Instagram</span></Link>
        <Link href="https://www.linkedin.com/company/magui-studio" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><LinkedinLogo /> <span>LinkedIn</span></Link>
      </div>
      <ScrollTopLink>Voltar ao topo <ArrowUp /></ScrollTopLink>
    </div>
  </footer>;
}
