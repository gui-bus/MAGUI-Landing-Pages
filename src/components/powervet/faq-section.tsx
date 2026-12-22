import { ArrowUpRight, Plus } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import Link from "next/link";
import { contact } from "./data";
import { FieldLabel } from "./ui";

const questions = [
  ["Preciso agendar a consulta?", "Sim. Informe a espécie e o motivo da visita. A equipe confirma o horário pelo WhatsApp e orienta sobre o preparo."],
  ["Não encontrei minha espécie no guia. E agora?", "Escolha “Outra espécie” na solicitação e escreva o nome do animal. A equipe verifica se a clínica pode atendê-lo e quais documentos são necessários."],
  ["Como devo transportar meu animal?", "As orientações variam de acordo com a espécie e o tamanho do animal. Ao marcar a consulta, descreva a caixa ou o recipiente que pretende usar e confirme os detalhes com a equipe."],
  ["É preciso fazer jejum?", "O preparo depende da espécie e do procedimento. Antes de alterar a rotina alimentar, confirme com o médico-veterinário se há alguma orientação específica."],
  ["A clínica atende emergências?", "O plantão é sob consulta. Confirme a disponibilidade com a equipe. Em caso de emergência, procure atendimento veterinário imediato, sem aguardar uma resposta por mensagem."],
  ["A POWERVET aceita convênios?", "O atendimento é particular. Você pode consultar os valores e as formas de pagamento com a recepção antes de agendar."],
  ["Como funciona a internação?", "A equipe acompanha a evolução do paciente em ambientes adaptados, com controle de temperatura, umidade e iluminação, e combina com o tutor como serão enviadas as atualizações."],
  ["Vocês fazem corte de unhas e de bico?", "Sim. O médico-veterinário avalia o crescimento e o desgaste antes de indicar o procedimento adequado."],
];

export function PowervetFaqSection() {
  return (
    <section id="duvidas" className="pvt-faq pvt-block">
      <div>
        <FieldLabel>Para tutores</FieldLabel>
        <h2>Dúvidas frequentes</h2>
        <Link className="pvt-line" href={contact("Olá, POWERVET! Tenho uma dúvida sobre a consulta de um animal silvestre ou exótico.")} target="_blank" rel="noopener noreferrer">
          Fazer outra pergunta <ArrowUpRight size={20} />
        </Link>
        <Image data-pvt-reveal src="/images/powervet/camaleao.webp" width={1000} height={500}
          alt="" sizes="(max-width:760px) 75vw, 32vw" />
      </div>
      <div className="pvt-folds">
        {questions.map(([question, answer]) => (
          <details key={question} name="pvt-faq">
            <summary>{question}<Plus size={22} /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
