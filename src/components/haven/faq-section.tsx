import { HavenAccordion } from "./accordion";

const faqs = [
  { title: "A Haven atende só crianças?", text: "Não. Acolhemos crianças, adolescentes e adultos, com foco em pessoas autistas e outras neurodivergências. Cada atendimento é conversado de forma individual." },
  { title: "Posso conhecer o espaço antes de cortar?", text: "Sim. Podemos combinar uma visita de familiarização para conhecer o ambiente, a equipe e os materiais. Conte para a gente o que você espera desse primeiro contato." },
  { title: "Posso ir com um acompanhante?", text: "Sim. Uma pessoa de confiança pode acompanhar a visita. Também respeitamos a autonomia e as preferências de quem será atendido." },
  { title: "E se eu precisar fazer uma pausa?", text: "Combinamos uma forma de sinalizar antes de começar. Podemos pausar, adaptar o atendimento ou conversar sobre continuar em outro dia." },
  { title: "É possível conversar sobre máquina, tesoura e outros materiais?", text: "Sim. Compartilhe o que costuma funcionar e o que incomoda. A escolha dos materiais e as possibilidades de adaptação são conversadas antes do atendimento." },
  { title: "Como funciona o agendamento?", text: "A conversa começa no WhatsApp. Você pode contar sobre suas preferências, perguntar sobre o espaço e combinar uma visita ou atendimento com a equipe." },
];

export function HavenFaqSection() {
  return (
    <section id="duvidas" className="hn-faq hn-section">
      <div><p className="hn-eyebrow">Perguntar faz parte.</p><h2 data-hn-heading>Vamos deixar<br />mais claro?</h2><p data-hn-reveal>Algumas respostas para ajudar você a chegar com mais previsibilidade.</p></div>
      <HavenAccordion items={faqs} />
    </section>
  );
}
