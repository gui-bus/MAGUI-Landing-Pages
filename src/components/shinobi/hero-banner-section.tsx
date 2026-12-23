import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, Leaf } from "@phosphor-icons/react/ssr";
import { flavors } from "./data";

export function ShinobiHeroBannerSection() {
  return (
    <>
      <section className="sn-duel">
        <Image className="sn-warrior" src="/images/shinobi/kabuto.webp" alt="Samurai de armadura negra diante do sol vermelho"
          width={1881} height={836} sizes="(max-width: 760px) 96vw, 80vw" preload />
        <div className="sn-wind" aria-hidden="true">
          {Array.from({ length: 9 }, (_, i) => (
            <Leaf key={i} weight="fill" style={{ left: (i * 23 % 56 + 48) + "%",
              animationDelay: -i * 1.73 + "s", animationDuration: 7 + i % 4 + "s" }} />
          ))}
        </div>
        <div className="sn-duel-copy">
          <div className="sn-seal"><span lang="ja">忍</span> Shinobi Energy Drink</div>
          <h1>Energia<br /><em>samurai.</em></h1>
          <p>Seis sabores de energético em latas de 269&nbsp;ml. Descubra qual é o seu clã.</p>
          <Link href="#clas" className="sn-cta">Descobrir meu clã <ArrowDownRight size={22} weight="bold" /></Link>
        </div>
        <div className="sn-blade" aria-hidden />
        <div className="sn-hero-can">
          <Image src={flavors[1].path + "/lata.webp"} width={1920} height={1080} sizes="(max-width: 760px) 80vw, 48vw" preload
            alt="Lata de Shinobi de morango" />
        </div>
      </section>
      <div className="sn-band" aria-hidden>
        {[0,1].map(copy => (
          <div key={copy}>{flavors.map(f => <span key={f.slug}>{f.name}</span>)}</div>
        ))}
      </div>
    </>
  );
}
