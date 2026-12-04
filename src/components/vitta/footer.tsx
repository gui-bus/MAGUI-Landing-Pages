import Image from "next/image";
import Link from "next/link";
import { ScrollTopLink } from "@/components/scroll-top-link";
import { brand, images, links } from "./data";

export function VittaFooter() {
  return (
    <footer id="agenda" className="vv-footer vv-section">
      <div className="vv-footer-invite"><div><p className="vv-kicker">A próxima fase começa com uma conversa.</p><h2 data-vv-heading>Vamos olhar<br />para a sua pele?</h2></div><Link className="vv-book-circle" href={links.whatsapp} target="_blank" rel="noreferrer"><span aria-hidden="true">＋</span>Agendar<br />avaliação</Link></div>
      <div className="vv-footer-info"><div><p>Encontre a VITTA</p><Link href={links.location} target="_blank" rel="noreferrer">{brand.address}</Link><span>Segunda a sexta, das 9h às 19h</span></div><div><p>Fale com a gente</p><Link href={links.whatsapp} target="_blank" rel="noreferrer">{brand.phone}</Link><Link href={`mailto:${brand.email}`}>{brand.email}</Link></div><div><p>Acompanhe</p><Link href={links.instagram} target="_blank" rel="noreferrer">Instagram</Link></div></div>
      <div className="vv-footer-brand"><Image src={images.logoDark} width={240} height={92} alt="VITTA — Saúde da pele" /><span>Ciência para cuidar.<br />Liberdade para ser.</span></div>
      <div className="vv-footer-bottom">
        <span>© {new Date().getFullYear()} VITTA. Saúde da pele.</span>
        <div className="vv-footer-credits">
          <span>
            Oferecido por{" "}
            <Link href="https://magui.studio" target="_blank" rel="noopener noreferrer" className="vv-magui-credit">
              <strong>MAGUI</strong><span className="vv-magui-dot">.</span>studio
            </Link>
          </span>
          <span aria-hidden="true" className="vv-footer-divider">|</span>
          <ScrollTopLink className="vv-footer-top">Voltar ao topo <span aria-hidden="true">↑</span></ScrollTopLink>
        </div>
      </div>
    </footer>
  );
}
