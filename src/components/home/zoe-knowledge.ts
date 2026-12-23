import { hostingIntent, hostingResponse, type HostingStep } from "./zoe-hosting";
import { inputError, questionLimit } from "./zoe-input";
import { topics, type Topic } from "./zoe-data";
import { normalize, outsideScope, webSubject } from "./zoe-language";

const ids = Object.keys(topics) as Topic[];
const ignored = new Set(`
  a ao as com da das de do dos e em eu meu minha na no o os ou para pela pelo por pra
  qual quais que se seu um uma voces site sites pagina paginas
  fazer fazem faz faco funciona gostaria posso preciso quero tem ter comprar ver
  como quanto fica quando onde ja sou tenho antes inclui vou me vai estar
  oi ola saber poderia pode dizer sobre criam criar projeto projetos
  quantas quantos por mais simples partir seria media medio uteis normalmente
  geralmente mesmo conseguir nova novo desenvolver montar construir
  voce ainda nao sim entender explicar melhor falar mais pouco comigo isso disso
  alguma algum tambem dela dele junto incluso inclusa parte custa
  queria da dao dar colocar ta meus minhas gostaria mostrar consegue rodar ai
  obrigatoria obrigatorio mes mensal funcionar pedir precisa estou area
  registrado registrada aceita aceitam usar utilizar esta estao pro mandar
`.trim().split(/\s+/));

function terms(text: string) {
  const normalized = text
    .replace(/e[- ]?commerce/g, "ecommerce").replace(/e-mail/g, "email")
    .replace(/landing\s*page|\blp\b/g, "landing")
    .replace(/lojas?\s+(virtuais|virtual|online)/g, "loja")
    .replace(/\b(hospedagens|hospedar|hospedado|hosting|host)\b/g, "hospedagem")
    .replace(/\b(dominios|domino|domain)\b/g, "dominio")
    .replace(/a partir de quanto|quanto (que )?(fica|sai|custa|e\b)/g, "orcamento")
    .replace(/\b(prazos?|demora|tempo|entrega|dias|semanas)\b/g, "prazo")
    .replace(/\b(precos?|custos?|custam?|valores|valor|orcamentos?|cobram?|investimento|parcel\w+|pagamento|pagar|entrada|dividir|\d+x)\b/g, "orcamento");
  return [...new Set(normalized.match(/[a-z0-9]+/g))].filter(word => !ignored.has(word));
}

// Map words to a shared topic space using their distribution across example groups.
// A word in many groups carries less information than a topic-specific one.
const vocabulary = new Map<string, Set<Topic>>();
const examples = new Map<string, Topic>();
for (const id of ids) {
  for (const example of topics[id].examples) examples.set(normalize(example), id);
  for (const word of terms(normalize(topics[id].examples.join(" ")))) {
    if (!vocabulary.has(word)) vocabulary.set(word, new Set());
    vocabulary.get(word)!.add(id);
  }
}

function vector(words: string[]) {
  const scores = ids.map(id => words.reduce((sum, word) => {
    const groups = vocabulary.get(word);
    return groups?.has(id) ? sum + (word === "orcamento" || word === "prazo" ? 3 : 1) / groups.size : sum;
  }, 0));
  const norm = Math.hypot(...scores) || 1;
  return scores.map(score => score / norm);
}

const centroids = ids.map(id => vector(terms(normalize(topics[id].examples.join(" ")))));

function normalizeQuestion(text: string) {
  // A hostname is one piece of context, even when it contains a portfolio name.
  const input = normalize(text);
  if (!/\b(dominio|hospedagem|tenho|possuo|registrei|comprei|usar|utilizar|aproveitar|manter)\b/.test(input)) return input;
  return normalize(text.replace(/(?<![\w@.-])(?:https?:\/\/)?(?:[a-z0-9-]+\.)+(?:br|com|net|org|io|studio|dev|app|digital|online|store|site)\b/gi, " dominio "));
}

export function matchTopic(text: string): Topic | "quote" | undefined {
  if (inputError(text, questionLimit)) return;
  const input = normalizeQuestion(text);
  return outsideScope(input) ? undefined : classify(input);
}

function classify(input: string): Turn["topic"] {
  const exact = examples.get(input);
  if (exact) return exact;
  const words = terms(input);
  const known = words.filter(word => vocabulary.has(word));
  const web = webSubject.test(input);
  const askingForSite = /\b(quero|queria|preciso|gostaria|fazem|criam|criar|fazer|montar) (de )?(um |uma )?(site|pagina)\b/.test(input);
  if (/\b(cardapio digital|menu online)\b/.test(input)) return "menu";
  if (/\b(?:preco|valor|custo|prazo|orcamento) (?:do|da|de um|de uma) (?:site|landing|pagina|projeto)\b/.test(input)) {
    if (known.includes("prazo")) return known.includes("orcamento") ? "quote" : "delivery";
    return "price";
  }
  if (/\be ?mail (?:de contato|da magui)\b/.test(input)) return "contact";
  if (hostingIntent(input)) return "hosting";
  if (!web && known.length * 2 <= words.length && words.length > 1) return;
  if (known.includes("orcamento") && known.includes("prazo")) return "quote";
  if (known.includes("orcamento") && web && !/\b(dominio|hospedagem|suporte|manutencao|pagamento online|receber pagamentos?|checkout|frete)\b/.test(input)) return "price";
  if (/\b(desconto|a vista|pix|cartao|boleto|juros)\b/.test(input)) return "conditions";
  if (/\b(trafego pago|anuncios?|anunciar|google ads)\b/.test(input)) return "campaign";
  if (web && /\b(confeitaria|doceria|bolos?)\b/.test(input)) return "bakery";
  if (/\b((mostrar|apresentar|divulgar) (o )?meu trabalho|portfolio profissional|fotografo)\b/.test(input)) return "showcase";
  if (known.includes("portfolio")) return "portfolio";
  if (known.includes("pedidos") && known.includes("whatsapp")) return "catalog";
  if (/\b(velocidade|google|seo)\b/.test(input)) return "seo";
  if (/\b(criacao|processo|ajustes)\b/.test(input)) return "process";
  if (/\b(por onde comecar|por onde comeco)\b/.test(input)) return "materials";
  if (/\b(vender|vendas de)\b/.test(input) && !/\b(frete|checkout)\b/.test(input)) return "catalog";
  if (/\b(receber|pagar) (pagamentos? )?(pelo|no) (proprio )?site\b/.test(input)) return "store";
  if (/\b(crm|integracao|integrar)\b/.test(input)) return "integrations";
  if (/\b(imobiliaria|imoveis|corretor)\b/.test(input)) return "property";
  if (/\b(dentistas|segmentos|nichos|setores)\b/.test(input)) return "industries";
  if (/\b(mensalidade|manutencao|suporte)\b/.test(input)) return "support";
  if (known.includes("hospedagem") || known.includes("dominio")) return "hosting";
  if (/\b(quem (e|sao) (a )?magui|quem sao voces|sobre a magui)\b/.test(input)) return "services";
  if (/\b(nao tenho (um )?site|por onde comeco|como comecar|comecar do zero)\b/.test(input)) return "materials";
  if (known.includes("orcamento") && known.length * 2 > words.length &&
      !/\b(pagamento online|receber pagamentos?|checkout|frete)\b/.test(input)) return "price";
  if (known.includes("checkout") || known.includes("frete")) return "store";
  if (known.includes("botao") && known.includes("whatsapp")) return "integrations";
  if (known.includes("instagram") && !known.includes("anuncios")) return "social";
  if (/\b(tenho|possuo) (um )?site\b/.test(input) && !known.length) return "redesign";
  if (!known.length) return askingForSite ? "firstSite" : undefined;
  const query = vector(known);
  const ranked = centroids.map((center, index) => ({
    id: ids[index],
    similarity: center.reduce((sum, weight, i) => sum + weight * query[i], 0),
  })).sort((a, b) => b.similarity - a.similarity);
  const [first, second] = ranked;
  if (first.similarity >= 0.7 && first.similarity - second.similarity >= 0.15) return first.id;
  if (askingForSite) return "firstSite";
}

export type ProjectInfo = { title: string; description: string; href: string };
export type Turn = {
  text: string;
  topic?: Topic | "quote";
  reply: string;
  project?: ProjectInfo;
  context?: string;
  hostingStep?: HostingStep;
};

function followUp(input: string, previous: Turn, topic?: Turn["topic"]): string | undefined {
  const negative = /^(nao|nunca|nenhum|nada|zero|nem sei|ainda nao|eu nao)\b/.test(input)
    && input.split(" ").every(word => /^(ainda|nao|nunca|nenhum|nada|zero|nem|sei|eu|tenho|tive|entendo|entendi|disso|isso|nunca|registrei|um|dominio|hospedagem|logo|fotos|data|em|mente|defini|como|funciona|tecnico|dessas|coisas|de)$/.test(word));
  const positive = /^(sim|tenho|ja tenho|ja possuo|ja registrei|ja comprei|possuo|tenho sim)( sim| um| dominio| um dominio| registrado| ja tenho)?$/.test(input);
  if (previous.topic === "delivery" && /^(e )?(para |pra )?(uma )?landing page$/.test(input)) return topics.delivery.answer;
  if (previous.topic === "support" && topic === "price" && !/\b(site|landing|projeto|loja|lp)\b/.test(input)) {
    return "O valor do plano de suporte depende das atualizações que você pretende fazer. Conte à equipe o que gostaria de mudar e com que frequência para pedir uma proposta de manutenção.";
  }
  if ((previous.topic === "price" || previous.topic === "quote") && topic === "price" && /\b(entrada|parcelas|3x|quanto fica cada)\b/.test(input)) {
    return "Por exemplo, em um projeto de R$ 1.500, a entrada de 40% fica em R$ 600. Se você dividir o restante em duas parcelas iguais, cada uma fica em R$ 450. 😊";
  }
  if (topic && topic !== previous.topic) return;
  if (previous.topic === "delivery") {
    if (negative) return "Sem problema! Você pode começar definindo o que quer divulgar. Quando o conteúdo e as funcionalidades estiverem definidos, a equipe combina a data de entrega com você.";
    if (positive || /^(sim |preciso |seria |consegue |tem que ser )?(para |pra |ate |no )?(amanha|semana|mes|dia|urgente|segunda|terca|quarta|quinta|sexta|sabado|domingo)\b/.test(input)) return "Vale passar a data desejada e o que já está pronto para a equipe pelo WhatsApp. Assim ela consegue avaliar o prazo antes de assumir um compromisso.";
  }
  if (previous.topic === "services" && negative) return "Vamos descobrir juntos? 😊 Toque em “Começar um projeto” e escolha “Preciso de ajuda para decidir”. Vou fazer algumas perguntas sobre seu público e sugerir um formato.";
  if (previous.topic === "materials" && negative) return "Sem problema! Comece contando o que você vende ou oferece. Até uma descrição curta e um exemplo de site de que você gosta já ajudam a orientar a conversa.";
}

export function answerQuestion(text: string, previous?: Turn, projects: ProjectInfo[] = []): Turn {
  const error = inputError(text, questionLimit);
  if (error) return { text: "", reply: error };
  const input = normalizeQuestion(text);
  const fallback = "Posso ajudar com os sites e serviços da MAGUI.studio. 😊 Quer reformular a pergunta ou escolher um dos assuntos abaixo?";
  if (outsideScope(input)) return { text, reply: fallback };
  const project = projects.find(item => (" " + input + " ").includes(" " + normalize(item.title) + " "));
  if (project) return { text, topic: "portfolio", reply: project.description, project };
  const topic = classify(input);
  const hosting = previous?.topic === "hosting";
  const siteRequest = /\b(site|landing|projeto|loja|pagina)\b/.test(input);
  const related = !siteRequest && !/\b(contato|magui|whatsapp)\b/.test(input)
    && (!topic || ["price", "support", "contact", "materials", "integrations"].includes(topic));
  if (topic === "hosting" || (hosting && related)) {
    const cost = topic === "hosting" ? terms(input).includes("orcamento")
      : !siteRequest && (topic === "price" || /\b(pago|paga|mensal|por mes)\b/.test(input));
    const detail = hostingResponse(input, hosting ? previous.hostingStep : undefined, topic === "hosting", cost);
    if (detail) return { text, topic: "hosting", ...detail, context: hosting ? previous.context ?? previous.text : undefined };
  }
  const detail = previous && followUp(input, previous, topic);
  if (previous && detail) return { text, topic: previous.topic, reply: detail, context: previous.context ?? previous.text };
  if ((topic === "delivery" || topic === "quote") && /\b(institucional|lancamento)\b/.test(input)) {
    const estimate = "Para páginas de lançamento e sites institucionais de alto padrão, a estimativa é de 10 a 20 dias úteis. A equipe combina o cronograma com você antes de começar, levando em conta o conteúdo, o design e as integrações.";
    return { text, topic, reply: topic === "quote" ? topics.price.answer + "\n\n" + estimate : estimate };
  }
  if (/^(oi+|ola|bom dia|boa tarde|boa noite|obrigad[oa]|valeu|tudo bem)( zoe)?$/.test(input)) {
    return { text, reply: "Estou por aqui! 😊 Posso ajudar com formatos de site, valores, prazos e dúvidas sobre a publicação." };
  }
  const reply = topic === "quote" ? topics.price.answer + "\n\n" + topics.delivery.answer
    : topic ? topics[topic].answer
    : fallback;
  return { text, topic, reply };
}
