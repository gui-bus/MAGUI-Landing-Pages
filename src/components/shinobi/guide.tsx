import Link from "next/link";
import { Plus, WhatsappLogo } from "@phosphor-icons/react/ssr";
import { shinobiWhatsappHref } from "./data";

const questions = [
  ["Posso misturar sabores no pedido?", "Sim. Escolha o primeiro sabor, adicione ao pedido e toque em “Escolher sabores” para incluir os outros. Você pode ajustar cada quantidade antes de enviar."],
  ["O que vem no kit degustação?", "São seis latas de 269 ml, uma de cada sabor. Se quiser repetir algum deles, acrescente uma lata avulsa ao pedido."],
  ["Onde encontro os ingredientes?", "Na seção de sabores, selecione a lata e abra “Ver rótulo”. Você pode ampliar a imagem para conferir os ingredientes e a tabela nutricional."],
  ["Como confirmo o pedido?", "Abra “Meu pedido”, confira os itens e toque em “Pedir pelo WhatsApp”. Envie a mensagem para combinar o pagamento e confirmar o frete e a disponibilidade."],
];

export function ShinobiGuide() {
  return (
    <div id="duvidas" className="sn-guide">
      <div>
        <h2>Dúvidas<br />frequentes</h2>
        <Link href={shinobiWhatsappHref} target="_blank" rel="noopener noreferrer">
          <WhatsappLogo size={23} /> Falar com a Shinobi
        </Link>
      </div>
      <div>
        {questions.map(([title, text]) => (
          <details key={title} name="shinobi-questions">
            <summary>{title}<Plus size={24} /></summary>
            <p>{text}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
