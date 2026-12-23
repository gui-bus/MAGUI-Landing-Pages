import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, Pepper, Star } from "@phosphor-icons/react/ssr";
import { assets } from "./data";
import { Encore } from "./kitchen";

export function MatchNight() {
  return (
    <>
      <section className="nl-rounds" id="rodizio">
        <div className="nl-reveal">
          <div className="nl-bill"><Star weight="fill" /> Luta principal <Star weight="fill" /></div>
          <h2>Rodízio<br />mexicano</h2>
          <p>Quando a turma não chega a um acordo, dá pra provar um pouco de tudo. Consulte os sabores e o valor por pessoa com a equipe.</p>
        </div>
        <ol>
          <li><b>01</b><div><h3>Abra a rodada</h3><p>Nachos no centro, guacamole de um lado e salsa do outro. Comece dividindo.</p></div></li>
          <li><b>02</b><div><h3>Troque de canto</h3><p>Alterne os tacos com as quesadillas e descubra qual recheio merece uma revanche.</p></div></li>
          <li><b>03</b><div><h3>Feche com churros</h3><p>Reserve espaço para os churros com canela e doce de leite. Pergunte pelo doce do dia.</p></div></li>
        </ol>
      </section>
      <div className="nl-table" id="casa">
        <Image src={assets + "mesa.webp"} width={1254} height={1254} alt="Amigos dividem tacos entre máscaras e cartazes de lucha libre" />
        <section className="nl-crowd">
          <div className="nl-reveal">
            <h2>A torcida<br />é a sua mesa.</h2>
            <p>No Nacho Libre, as máscaras e os cartazes de luta livre dividem o salão com o cheiro de tortilha na chapa. O barulho vem das mesas, entre uma rodada de tacos e a disputa pelo último nacho.</p>
          </div>
        </section>
        <Encore />
      </div>
    </>
  );
}

const answers = [
  ["A comida é muito apimentada?", "A intensidade varia de prato para prato. Se preferir um sabor mais suave, pergunte à equipe quais opções levam jalapeño e quais molhos podem vir à parte."],
  ["Preciso escolher o rodízio?", "Você também pode pedir porções individuais. Se quiser compartilhar, os nachos são um bom começo."],
  ["E se eu tiver uma restrição alimentar?", "Avise a equipe antes de pedir. Confirme os ingredientes e o modo de preparo de cada prato, inclusive dos molhos."],
  ["Que horas a cozinha fecha?", "A cozinha funciona todos os dias, das 12h às 23h."],
];

export function HouseGuide() {
  return (
    <section className="nl-guide" id="duvidas">
      <div className="nl-reveal">
        <Pepper weight="fill" />
        <h2>Antes do<br />primeiro<br />round</h2>
        <Link className="nl-ticket" href="#visite">Como chegar <ArrowDownRight /></Link>
      </div>
      <div>{answers.map(([title, answer]) => (
        <details key={title} name="nl-guide">
          <summary>{title}</summary>
          <p>{answer}</p>
        </details>
      ))}</div>
    </section>
  );
}
