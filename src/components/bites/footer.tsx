import Link from "next/link";
import { ArrowUp } from "@phosphor-icons/react/ssr";
import { ScrollTopLink } from "@/components/scroll-top-link";
import { Logo, Navigation, Order, Photo } from "./ui";

export function Footer() {
  return <footer>
    <div className="bt-last">
      <Photo name="frango" alt="" />
      <div><h2>Só mais um?</h2><Order label="Pedir na Mavelli" /></div>
      <Photo name="queijo" alt="" />
    </div>
    <Logo />
    <Navigation />
    <div className="bt-credits"><Link href="/">Oferecido por MAGUI.studio</Link><ScrollTopLink>Voltar ao topo <ArrowUp /></ScrollTopLink></div>
  </footer>;
}
