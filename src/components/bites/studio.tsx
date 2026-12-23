import { Photo } from "./ui";

export function Studio() {
  return <section className="bt-studio" id="cozinha">
    <div className="bt-split">
      <figure>
        <Photo name="equipe" alt="Equipe da Bites com uma bandeja de coxinhas" />
        <Photo name="balcao" alt="Entrega da caixa no balcão" />
      </figure>
      <div>
        <h2>Prazer,<br/>nós somos<br/>a Bites!</h2>
        <p>Na nossa loja, o dia começa com a bancada cheia de massa e recheios. É ali que a gente fecha cada esfiha, enrola as bolinhas de queijo e dá forma àquela pontinha da coxinha.</p>
        <p>Tem gente que passa no balcão pra pegar uma porção. Tem quem encomende centenas pra festa. A gente prepara os dois aqui mesmo, na mesma cozinha.</p>
      </div>
    </div>
    <div className="bt-prep">
      <Photo name="modelagem" alt="Mãos modelando a ponta da coxinha" />
      <Photo name="bandeja" alt="Fileiras de coxinhas empanadas" />
      <Photo name="fritura" alt="Coxinhas douradas saindo da fritadeira" />
      <Photo name="forno" alt="Esfihas e enroladinhos dourando no forno" />
    </div>
  </section>;
}
