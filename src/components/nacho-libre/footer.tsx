import Link from "next/link";
import Image from "next/image";
import { ArrowUp, MapPin, Star } from "@phosphor-icons/react/ssr";
import { ScrollTopLink } from "@/components/scroll-top-link";
import { address, assets } from "./data";
import { MavelliLink } from "./mavelli-link";

export function NachoFooter() {
  return (
    <footer className="nl-footer">
      <div className="nl-champion">
        <Image src={assets + "arena.webp"} width={1680} height={560} alt="Lutador comemorando no ringue diante da torcida" />
      </div>
      <div id="visite" className="nl-stub nl-reveal">
        <div>
          <div className="nl-bill"><Star weight="fill" /> Nacho Libre <Star weight="fill" /></div>
          <h2>Vem pra arena!</h2>
          <p>{address}</p>
          <Link className="nl-ticket" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`} target="_blank" rel="noopener noreferrer"><MapPin weight="bold" /> Abrir mapa</Link>
        </div>
        <div>
          <strong>Todos os dias</strong>
          <b>12h às 23h</b>
          <span aria-hidden="true" />
        </div>
      </div>
      <div className="nl-bottom">
        <Image src={assets + "logo-white.webp"} width={1095} height={858} alt="Nacho Libre" />
        <nav aria-label="Rodapé">
          <Link href="#menu">Cardápio</Link>
          <Link href="#cozinha">Cozinha</Link>
          <Link href="#rodizio">Rodízio</Link>
          <Link href="#duvidas">Dúvidas</Link>
        </nav>
        <MavelliLink />
      </div>
      <div className="nl-credit">
        <Link href="https://magui.studio" target="_blank" rel="noopener noreferrer">Oferecido por MAGUI.studio</Link>
        <ScrollTopLink>Voltar ao topo <ArrowUp /></ScrollTopLink>
      </div>
    </footer>
  );
}
