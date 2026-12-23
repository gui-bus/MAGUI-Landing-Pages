import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowRight } from "@phosphor-icons/react/ssr";
import { useState } from "react";
import { flavors } from "./data";

const clans = [
  { image: "dragon", name: "Dragão", profile: "Ácido e vibrante", pair: [0, 2] },
  { image: "tiger", name: "Tigre", profile: "Intenso e frutado", pair: [3, 1] },
  { image: "crane", name: "Grou", profile: "Suave e refrescante", pair: [4, 5] },
];

export function ShinobiClans({ choose }: { choose: (index: number) => void }) {
  const [index, setIndex] = useState<number | null>(null);

  return (
    <section id="clas" className="sn-clans">
      <div className="sn-intro">
        <h2>Escolha seu clã</h2>
        <p>Selecione o perfil que mais combina com você para revelar dois sabores.</p>
      </div>
      <div className="sn-scrolls">
        {clans.map((clan, i) => (
          <div className="sn-clan" key={clan.image} data-selected={index === i}>
            <Image src={`/images/shinobi/${clan.image}.webp`} width={1024} height={1536}
              sizes="(max-width:740px) 95vw, 560px" alt="" />
            <button aria-expanded={i === index} aria-controls={clan.image}
              onClick={() => setIndex(i === index ? null : i)}>
              <span><strong>{clan.name}</strong>{clan.profile}</span>
              <ArrowDownRight size={28} />
            </button>
            <div id={clan.image} className="sn-pair" hidden={i !== index}>
              {i === index && clan.pair.map(id => (
                <Link key={id} href="#sabores" onClick={() => choose(id)}>
                  <Image src={flavors[id].path + "/lata.webp"} alt="" width={1920} height={1080} sizes="(max-width: 760px) 45vw, 24vw" />
                  {flavors[id].name} <ArrowRight size={20} />
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
