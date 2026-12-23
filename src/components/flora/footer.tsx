import Image from "next/image";
import Link from "next/link";
import { ArrowUp, NavigationArrow, WhatsappLogo } from "@phosphor-icons/react/ssr";
import { ScrollTopLink } from "@/components/scroll-top-link";
import { contact, links } from "./data";

const route = "https://www.google.com/maps/dir/?api=1&destination=" +
  encodeURIComponent("Rua das Palmeiras, 1234, Jardim Verde, São Paulo, SP");

export function FloraFooter() {
  return (
    <footer id="visita" className="fg-footer">
      <div className="fg-sunset">
        <Image fill sizes="100vw" src="/images/flora/loja-noite.webp" alt="Estufa iluminada da Flora ao anoitecer" />
        <div>
          <span className="fg-kicker">Jardim Verde · São Paulo</span>
          <h2>Venha<br />sem pressa.</h2>
          <p>Passeie pela estufa, conheça as flores da semana e escolha suas plantas de perto. As vendas são exclusivas da loja física.</p>
          <Link className="fg-action" href={route} target="_blank" rel="noopener noreferrer">Traçar rota <NavigationArrow weight="fill" /></Link>
        </div>
      </div>
      <div className="fg-info">
        <div><h3>Endereço</h3><address>Rua das Palmeiras, 1234<br />Jardim Verde, São Paulo – SP</address></div>
        <div><h3>Horários</h3>Segunda a sábado, das 9h às 18h<br />Domingos e feriados, das 10h às 16h</div>
        <div><h3>Atendimento</h3><Link href={contact()}><WhatsappLogo /> Conversar no WhatsApp</Link></div>
      </div>
      <div className="fg-end">
        <Image src="/images/flora/folha.webp" fill sizes="100vw" alt="" />
        <Link href="#inicio"><Image src="/images/flora/logo-white.webp" width={903} height={349} alt="Flora" /></Link>
        <nav aria-label="Rodapé">{links.map(([id,label])=><Link href={`#${id}`} key={id}>{label}</Link>)}</nav>
        <div className="fg-credits"><Link href="/">Oferecido por MAGUI.studio</Link><ScrollTopLink>Voltar ao topo <ArrowUp /></ScrollTopLink></div>
      </div>
    </footer>
  );
}
