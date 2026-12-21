import Image from "next/image";
import { AuroraPhoto } from "./photo";

const photos = [
  { src: "sala-mar", title: "Sala e deque", caption: "Com as portas abertas, a sala se estende até a sombra das árvores.", alt: "Sofá de linho diante do deque com vista para o mar", sizes: "90vw, 50vw" },
  { src: "brises", title: "Brises", caption: "A luz desenha faixas na madeira.", alt: "Sombras dos brises sobre a fachada", sizes: "45vw, 23vw" },
  { src: "ducha", title: "Ducha", caption: "Depois da praia, um banho entre pedras e folhagens.", alt: "Ducha ao ar livre entre paredes de pedra e folhas tropicais", sizes: "45vw, 23vw" },
  { src: "rede", title: "Varanda", caption: "Da rede, o mar entre as árvores.", alt: "Rede de algodão na varanda com vista para a praia", sizes: "45vw, 33vw" },
  { src: "suite-mata", title: "Suíte", caption: "A brisa atravessa as cortinas e traz a mata para perto.", alt: "Suíte com cortinas leves e varanda voltada para a mata", sizes: "90vw, 40vw" },
];

export function AuroraConceptSection() {
  return <section id="o-aurora" className="au-wrap au-concept">
    <div className="au-intro">
      <h2>Uma casa aberta<br /><em>à mata e ao mar.</em></h2>
      <p>No Aurora, as portas de vidro se recolhem e a sala se estende até a varanda. Pelos brises de madeira, a luz de Camburi desenha novas sombras a cada hora.</p>
    </div>
    <div className="au-bento">
      {photos.map(({ src, title, caption, alt, sizes }) => (
        <AuroraPhoto key={src} title={title} caption={caption}>
          <Image src={`/images/aurora/${src}.webp`} alt={alt} fill sizes={`(max-width:850px) ${sizes}`} />
        </AuroraPhoto>
      ))}
    </div>
  </section>;
}
