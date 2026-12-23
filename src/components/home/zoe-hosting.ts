import { topics } from "./zoe-data";

export type HostingStep = "domain" | "plan";

const replies = {
  start: "Tudo bem, dá para começar do zero! 😊 O domínio é o endereço do site, e a hospedagem é onde ele fica guardado.\n\nComece pensando em um nome fácil de lembrar. Antes de contratar algo, vale confirmar com a equipe o que já entra na proposta.",
  existing: "Sim! 😊 Se o domínio é seu e está ativo, em geral dá para manter o mesmo endereço, mesmo que a hospedagem mude. Basta ajustar para onde ele aponta quando o novo site estiver pronto.\n\nVocê já tem um plano de hospedagem também?",
  noPlan: "Ótimo, com o domínio registrado você já tem o endereço do site! 😊 Antes de contratar a hospedagem, vale conferir com a equipe qual plano atende ao projeto e o que está incluído na proposta.",
  plan: "Dá para avaliar o seu plano atual antes de contratar outro. 😊 Conte à equipe qual é o provedor e o nome do plano. Assim ela consegue conferir se ele atende às necessidades do novo site.",
  cost: "O registro do domínio e a hospedagem podem ter cobranças próprias. O valor depende do provedor e do plano. A equipe pode confirmar o que entra na proposta e quais renovações ficam por sua conta.",
  register: "Primeiro, confira a disponibilidade do endereço que você quer. Para um domínio .br, você pode fazer essa consulta no Registro.br. Se estiver livre, faça o registro em seu nome ou no da sua empresa e guarde os dados de acesso.",
  access: "Procure no seu e-mail o comprovante de registro ou de renovação do domínio. Ele costuma indicar em qual empresa você pode recuperar o acesso ao painel. Se outra pessoa fez o registro, peça a ela que confirme quem é o titular.",
  dns: "O DNS é o que aponta o seu domínio para o servidor do site. 😊 Em geral, você pode manter o registro onde está e ajustar só os dados do site, sem precisar transferir o domínio. Se já usa e-mail nesse endereço, avise a equipe antes da mudança.",
  email: "É possível manter o e-mail profissional ao mudar de site. Antes de fazer a troca, vale conferir quem hospeda as caixas de e-mail e preservar os registros de e-mail no DNS. Se o serviço fizer parte do plano antigo, combine a migração antes de cancelar.",
  migration: "Na migração, o ideal é preparar e testar o novo site antes de apontar o domínio para ele. Mantenha o plano anterior ativo até confirmar que o site e os e-mails estão funcionando.",
  details: "Pode enviar à equipe o endereço do site, o nome do provedor e o plano que você usa, se souber. Avise também se tem e-mail nesse domínio. Não envie sua senha por aqui. 😊",
};

const ownsDomain = /\b(?:(?:tenho|possuo|comprei|registrei|usar|utilizar|manter|aproveitar) (?:um |o |meu |o meu )?dominio|meu dominio|dominio (?:atual|ja registrado))\b/;
const hasPlan = /\b(?:tenho|possuo|contratei|uso|pago) (?:um plano de |uma |a )?hospedagem\b/;

export function hostingIntent(input: string) {
  return ownsDomain.test(input) || hasPlan.test(input) || /\bdns\b/.test(input)
    || (/\bdominio\b/.test(input) && /\b(hospedagem|registrar|transferir|renovar|painel|apontar|email|e mail)\b/.test(input));
}

// Only interpret short answers in the context of the question Zoe actually asked.
export function hostingResponse(input: string, step: HostingStep | undefined, direct: boolean, cost: boolean) {
  const answer = (reply: string, hostingStep?: HostingStep) => ({ reply, hostingStep });
  if (/\b(nao (tenho|consigo) acesso|perdi o acesso|nao sei onde|recuperar acesso)\b/.test(input)) return answer(replies.access);
  if (/\b(e ?mails?|caixas postais)\b/.test(input)) return answer(replies.email);
  if (cost || /\b(inclus[oa]|incluid[oa]|a parte|mensalidade|renovar|renovacao)\b/.test(input)) return answer(replies.cost);
  if (/\b(dns|apontar|transferir)\b/.test(input)) return answer(replies.dns);
  if (/\b(migrar|migracao|(?:trocar|mudar) (?:de |a |o )?(?:provedor|hospedagem))\b/.test(input)) return answer(replies.migration);
  if (/\b(o que|quais dados) (?:eu |preciso |devo )*(?:mando|enviar|mandar|passar)\b/.test(input)) return answer(replies.details);
  if (/\b(registrar|comprar) (?:um |o |meu )?(?:dominio|endereco)\b|^(como (faco (pra|para) )?)?registrar$/.test(input)) return answer(replies.register);
  if (/\bnao (tenho|registrei|comprei|possuo) (?:um )?dominio\b/.test(input)) return answer(replies.start);
  if (/\b(so (?:tenho |registrei |comprei )?(?:o |um )?dominio|apenas o dominio)\b/.test(input)
    || (ownsDomain.test(input) && /\b(sem|nao tenho) (?:a )?hospedagem\b/.test(input))) return answer(replies.noPlan);
  if (hasPlan.test(input) && !/\bnao (tenho|possuo|contratei)\b/.test(input)) return answer(replies.plan);
  if (step === "plan") {
    if (/^(sim|tenho|ja tenho|tenho sim|sim ja tenho|sim tenho|ja tenho sim|tenho tambem)$/.test(input)) return answer(replies.plan);
    if (/^(nao|ainda nao|nao tenho|nao tenho ainda|ainda nao tenho|nao tenho hospedagem)$/.test(input)) return answer(replies.noPlan);
  }
  if (ownsDomain.test(input) || (step === "domain" && /^(?:sim |ja )?(sim|tenho|ja tenho|tenho sim|comprei|registrei|possuo|dominio)(?: e (?:o )?dominio)?$/.test(input))) {
    return answer(replies.existing, "plan");
  }
  if ((step === "domain" || direct) && /^(nao|ainda nao|eu nao|nunca|nenhum|nada|zero|nem sei)( (ainda|nao|tenho|nada|sei|tive|entendo|entendi|disso|isso|nem|registrei|um|dominio|como|funciona|dessas|coisas|de))*$/.test(input)) return answer(replies.start);
  if (step === "domain" && /^(por onde comeco|como faco|me explica|como assim)$/.test(input)) return answer(replies.start);
  if (direct) return answer(topics.hosting.answer, "domain");
}
