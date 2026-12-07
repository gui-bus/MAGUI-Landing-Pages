import Image from "next/image";
import Link from "next/link";
import { ScrollTopLink } from "@/components/scroll-top-link";
import { havenImages, havenNav } from "./data";
import { HavenMotionToggle } from "./motion-toggle";
import { HavenBlueAtmosphere } from "./blue-atmosphere";
import { HavenVisitPlanner } from "./visit-planner";

export function HavenFooter() {
  return (
    <footer id="conversar" className="hn-footer hn-section">
      <HavenBlueAtmosphere className="hn-footer-atmosphere" />
      <HavenVisitPlanner />
      <div className="hn-footer-information">
        <div className="hn-footer-brand" data-hn-reveal><Link href="#inicio" aria-label="Haven, início"><Image src={havenImages.logoWhite} width={1038} height={355} sizes="(max-width: 800px) 190px, 250px" alt="Haven" /></Link><p>Salão e barbearia inclusivos.<br />Cuidado que respeita quem você é.</p></div>
        <nav aria-label="Navegação do rodapé" data-hn-reveal><span>Explore a Haven</span>{havenNav.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}</nav>
        <div className="hn-footer-contact" data-hn-reveal><span>Cuidado em todas as fases</span><p>Crianças, adolescentes e adultos.<br />Visitas com horário combinado.</p><HavenMotionToggle /></div>
      </div>
      <div className="hn-footer-bottom"><span>© {new Date().getFullYear()} Haven. Cuidado no seu ritmo.</span><div><span>Oferecido por <Link href="https://magui.studio" target="_blank" rel="noopener noreferrer"><strong>MAGUI</strong><span className="hn-magui-dot">.</span>studio</Link></span><span aria-hidden="true" className="hn-divider">|</span><ScrollTopLink className="hn-back-top">Voltar ao topo <span aria-hidden="true">↑</span></ScrollTopLink></div></div>
    </footer>
  );
}
