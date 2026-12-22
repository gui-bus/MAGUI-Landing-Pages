import { ArrowUp, ArrowUpRight } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import Link from "next/link";
import { ScrollTopLink } from "../scroll-top-link";
import { contact, powervetImages, powervetNav } from "./data";

export function PowervetFooter() {
  return (
    <footer className="pvt-footer">
      <div className="pvt-valley">
        <Image src={powervetImages.forest} width={1983} height={793} alt="Aves sobre a mata ao amanhecer" sizes="100vw" />
        <Image className="pvt-ferns" src="/images/powervet/folhas.webp" alt="" width={1254} height={1254} sizes="28vw" />
        <Link href="#inicio" aria-label="POWERVET — Início">
          <Image src={powervetImages.logoLight} width={1533} height={206} alt="POWERVET" sizes="68vw" />
        </Link>
      </div>
      <div className="pvt-foot-content">
        <div>
          <Image src={powervetImages.iconLight} width={64} height={64} alt="" />
          <p>Medicina veterinária para animais silvestres e exóticos.</p>
        </div>
        <nav aria-label="Navegação do rodapé">
          {powervetNav.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}
          <Link href="#primeira-visita">Primeira visita</Link>
        </nav>
        <div>
          <strong>Atendimento</strong>
          <span>Segunda a sexta, das 8h às 19h</span>
          <Link href={contact("Olá, POWERVET. Gostaria de confirmar a disponibilidade do plantão.")} target="_blank" rel="noopener noreferrer">
            Plantão sob consulta <ArrowUpRight size={17} />
          </Link>
          <Link href="#agendar">Solicitar horário <ArrowUpRight size={17} /></Link>
        </div>
      </div>
      <div className="pvt-credit">
        <span>© {new Date().getFullYear()} POWERVET</span>
        <span>Oferecido por <Link href="https://magui.studio" target="_blank" rel="noopener noreferrer"><strong>MAGUI</strong>.studio</Link></span>
        <ScrollTopLink>Voltar ao topo <ArrowUp size={18} /></ScrollTopLink>
      </div>
    </footer>
  );
}
