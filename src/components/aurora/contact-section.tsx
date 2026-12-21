import { AuroraFaq } from "./faq";

const questions = [
  ["Qual é a diferença entre as plantas?", "A Garden tem 128 m² e jardim privativo. A Terraço oferece 168 m² e varanda para receber. No último pavimento, a Horizonte tem 218 m² e vista panorâmica."],
  ["Quantas vagas tem cada residência?", "Garden e Terraço têm duas vagas cada. A Horizonte tem três."],
  ["Como consultar valores e disponibilidade?", "Informe pelo WhatsApp qual planta chamou sua atenção. A equipe pode confirmar as unidades disponíveis, os preços e as condições de pagamento."],
  ["Como agendar uma visita?", "Envie pelo WhatsApp os dias e horários que funcionam para você. A equipe vai confirmar a visita e enviar as orientações de chegada."],
];

export function AuroraContactSection() {
  return <section id="duvidas" className="au-contact au-wrap" aria-labelledby="au-faq-title">
    <h2 id="au-faq-title">Dúvidas frequentes</h2>
    <AuroraFaq questions={questions} />
  </section>;
}
