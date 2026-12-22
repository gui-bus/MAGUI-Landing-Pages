import Image from "next/image";
import { Asterisk } from "@phosphor-icons/react/ssr";
import { OpenZoeButton } from "./brief";

const steps = [
  ["A conversa", "Você conta o que faz, quem quer alcançar e o que espera da página. Juntos, decidimos o que merece destaque e qual caminho seguir."],
  ["O primeiro design", "Criamos a primeira versão da página com base no que combinamos. Você vê como a sua marca aparece na tela e nos conta o que quer mudar."],
  ["Os ajustes e a estreia", "Ajustamos o design com você até a aprovação. Depois, testamos a página no celular e no computador e colocamos tudo no ar."],
];

export function ProcessSection() {
  return <section className="mg-process" id="processo" aria-labelledby="process-title">
    <div className="mg-desk">
      <Image src="/utils/home-projects/processo.webp" alt="Esboços de páginas e referências visuais na mesa da MAGUI.studio"
        fill sizes="95vw" />
      <div data-home-reveal>
        <p className="mg-label"><Asterisk weight="bold" />Nosso processo</p>
        <h2 id="process-title">Da conversa<br /><em>à página no ar.</em></h2>
        <OpenZoeButton label="Começar meu projeto" />
      </div>
    </div>
    <ol data-home-stagger>
      {steps.map(([title,text],i) => <li key={title}>
        <span>0{i+1}</span><h3>{title}</h3><p>{text}</p>
      </li>)}
    </ol>
  </section>;
}
