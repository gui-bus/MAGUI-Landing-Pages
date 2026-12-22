export const formats = ["Landing page", "Site institucional", "Catálogo digital", "Outro"] as const;
export type Format = typeof formats[number];

const questions = {
  start: {
    topic: "Objetivo",
    text: "Vamos descobrir juntos. Qual é o principal objetivo do seu site?",
    options: [
      ["Receber contatos ou agendamentos", "contacts"],
      ["Vender produtos", "sales"],
      ["Divulgar imóveis", "property"],
      ["Apresentar minha marca ou meu trabalho", "brand"],
      ["Publicar conteúdos e novidades", "news"],
    ],
  },
  contacts: {
    topic: "Oferta",
    text: "O que o visitante precisa conhecer antes de falar com você?",
    options: [["Uma oferta específica", "offer"], ["Vários serviços e profissionais", "services"], ["Opções para comparar", "collection"]],
  },
  property: {
    topic: "Imóveis",
    text: "Você quer divulgar um empreendimento ou uma carteira de imóveis?",
    options: [["Um lançamento ou imóvel específico", "offer"], ["Uma carteira para venda ou locação", "collection"], ["A imobiliária e seus serviços", "services"]],
  },
  sales: {
    topic: "Destaque",
    text: "O que vai estar em destaque?",
    options: [["Um único lançamento", "offer"], ["Uma seleção de produtos", "collection"], ["A marca e suas linhas de produtos", "services"]],
  },
  brand: {
    topic: "Apresentação",
    text: "Como você imagina contar essa história?",
    options: [["Uma apresentação curta, com um convite no final", "offer"], ["Com espaço para equipe, história e projetos", "services"], ["Mostrando trabalhos ou peças disponíveis", "collection"]],
  },
  news: {
    topic: "Frequência",
    text: "Com que frequência pretende publicar?",
    options: [["Só durante uma campanha", "offer"], ["Toda semana, com artigos novos", "editorial"], ["De vez em quando, junto com os serviços", "services"]],
  },
  offer: {
    topic: "Ação esperada",
    text: "Qual seria o próximo passo ideal para quem chega?",
    options: [["Chamar no WhatsApp", "landing"], ["Preencher um formulário", "landing"], ["Explorar outras soluções da empresa", "site"], ["Comprar e pagar no site", "store"]],
  },
  services: {
    topic: "Navegação",
    text: "Como o visitante deve explorar o conteúdo?",
    options: [["Numa página direta, até o contato", "landing"], ["Em páginas próprias para cada assunto", "site"], ["Com filtros para comparar opções", "catalog"]],
  },
  collection: {
    topic: "Após a escolha",
    text: "Depois de escolher, o que o cliente faz?",
    options: [["Pede detalhes ou orçamento", "catalog"], ["Envia uma seleção pelo WhatsApp", "catalog"], ["Finaliza a compra e paga online", "store"]],
  },
  editorial: {
    topic: "Organização",
    text: "Como você quer organizar as publicações?",
    options: [["Por assuntos, com busca e categorias", "blog"], ["Numa seção de novidades da empresa", "site"], ["Como uma série de ofertas com filtros", "catalog"]],
  },
} as const;

export const results = {
  landing: { type: "Landing page", title: "Landing page", reason: "Uma página com uma mensagem central e um convite claro ajuda quem chega a dar o próximo passo sem se perder pelo caminho." },
  site: { type: "Site institucional", title: "Site institucional", reason: "Com páginas para cada assunto, as pessoas podem conhecer sua marca e explorar os serviços no próprio ritmo antes de entrar em contato." },
  catalog: { type: "Catálogo digital", title: "Catálogo digital", reason: "Fotos, filtros e detalhes lado a lado facilitam a escolha. O cliente pode enviar o que selecionou diretamente pelo WhatsApp." },
  store: { type: "Outro", title: "Loja virtual", reason: "Como você quer receber pagamentos no site, vale planejar um carrinho, um checkout e a gestão dos pedidos." },
  blog: { type: "Outro", title: "Blog ou portal", reason: "Uma área de publicação com categorias e busca ajuda a manter os conteúdos organizados à medida que o acervo cresce." },
} satisfies Record<string, { type: Format; title: string; reason: string }>;

type Question = keyof typeof questions;
type Result = keyof typeof results;
type Next = Question | Result;
export type Answer = { question: string; topic: string; labels: string[]; next: Next };
type GuideQuestion = {
  topic: string;
  text: string;
  exclusive?: string;
  options: readonly (readonly [string, Next])[];
};

// A quarta pergunta confirma ou ajusta o formato sugerido pelas respostas iniciais.
const scope: Record<Result, GuideQuestion> = {
  landing: {
    topic: "Estrutura",
    text: "O que precisa ter espaço próprio no site?",
    options: [
      ["Uma única oferta, com benefícios e contato", "landing"],
      ["Cada serviço precisa de uma página", "site"],
      ["Cada produto ou imóvel precisa de uma ficha", "catalog"],
    ],
  },
  site: {
    topic: "Estrutura",
    text: "Qual parte do site você pretende ampliar com o tempo?",
    options: [
      ["Serviços, equipe e projetos realizados", "site"],
      ["Uma biblioteca de artigos e notícias", "blog"],
      ["Uma vitrine de itens para comparar", "catalog"],
      ["Por enquanto, só preciso de uma página de campanha", "landing"],
    ],
  },
  catalog: {
    topic: "Seleção",
    text: "Como as pessoas devem encontrar o que procuram?",
    options: [
      ["Por filtros como preço, categoria ou localização", "catalog"],
      ["Em uma vitrine com detalhes de cada opção", "catalog"],
      ["Quero destacar só uma oferta por campanha", "landing"],
      ["Quero um carrinho com pagamento no site", "store"],
    ],
  },
  store: {
    topic: "Pagamento",
    text: "Onde a compra deve ser concluída?",
    options: [
      ["No próprio site, com carrinho e pagamento", "store"],
      ["Em um link de pagamento para uma oferta única", "landing"],
      ["Pelo WhatsApp, depois de selecionar os itens", "catalog"],
    ],
  },
  blog: {
    topic: "Publicação",
    text: "Que papel os conteúdos terão no site?",
    options: [
      ["Serão o foco, com autores e categorias", "blog"],
      ["Serão uma seção de apoio aos serviços", "site"],
      ["Farão parte de uma campanha temporária", "landing"],
    ],
  },
};

const propertyQuestions: Partial<Record<Next, GuideQuestion>> = {
  offer: {
    topic: "Contato",
    text: "Como você quer que o interessado fale com a equipe?",
    options: [["Agendar uma visita", "landing"], ["Pedir a tabela pelo WhatsApp", "landing"], ["Preencher uma ficha de interesse", "landing"], ["Ver outros imóveis", "catalog"]],
  },
  collection: {
    topic: "Após a escolha",
    text: "E quando alguém encontrar um imóvel interessante?",
    options: [["Pedir detalhes ao corretor", "catalog"], ["Agendar uma visita", "catalog"], ["Enviar favoritos pelo WhatsApp", "catalog"]],
  },
  catalog: {
    topic: "Busca",
    text: "Como você imagina a busca pelos imóveis?",
    options: [["Filtros de bairro, preço e metragem", "catalog"], ["Mapa com imóveis disponíveis", "catalog"], ["Fichas com fotos e plantas", "catalog"]],
  },
  landing: {
    topic: "Estrutura",
    text: "O que você pretende mostrar além do empreendimento?",
    options: [["Só detalhes do lançamento e contato", "landing"], ["Outros imóveis disponíveis", "catalog"], ["A história e os serviços da imobiliária", "site"]],
  },
};

const themes = {
  contacts: {
    audience: "Quem você quer trazer para a agenda?",
    people: ["Novos clientes", "Clientes que já atendo", "Empresas e parceiros"],
    tools: ["Agenda online", "WhatsApp", "CRM de atendimento", "E-mail de confirmação"],
    assets: ["Lista de serviços", "Fotos da equipe", "Depoimentos"],
  },
  sales: {
    audience: "Quem costuma comprar seus produtos?",
    people: ["Consumidores finais", "Lojistas e revendedores", "Empresas"],
    tools: ["WhatsApp", "Controle de estoque", "CRM de vendas", "E-mail marketing"],
    assets: ["Fotos dos produtos", "Preços e descrições", "Catálogo em PDF"],
  },
  property: {
    audience: "Quem você quer atrair para os imóveis?",
    people: ["Pessoas procurando moradia", "Investidores", "Corretores parceiros"],
    tools: ["CRM imobiliário", "WhatsApp", "Mapa dos imóveis", "Agendamento de visitas"],
    assets: ["Fotos ou imagens em 3D", "Plantas e metragens", "Tabelas de preços"],
  },
  brand: {
    audience: "Quem você quer que conheça melhor seu trabalho?",
    people: ["Clientes particulares", "Empresas contratantes", "Parceiros", "Imprensa"],
    tools: ["WhatsApp", "Instagram", "Formulário ligado ao CRM", "Agenda de reuniões"],
    assets: ["Portfólio de projetos", "Fotos da equipe", "Textos sobre a marca"],
  },
  news: {
    audience: "Para quem você vai escrever?",
    people: ["Leitores em geral", "Profissionais do setor", "Clientes da marca", "Assinantes"],
    tools: ["Newsletter", "Redes sociais", "Comentários", "Área de assinantes"],
    assets: ["Artigos prontos", "Banco de imagens", "Acervo para migrar"],
  },
};

const launches = {
  landing: "lançar a página", site: "publicar o site", catalog: "abrir a vitrine",
  store: "começar a vender online", blog: "publicar os primeiros artigos",
};

export const total = 8;
const noTools = "Nenhuma por enquanto";
const noAssets = "Vou começar do zero";

export function currentQuestion(path: Answer[]): GuideQuestion | null {
  const next = path.at(-1)?.next ?? "start";
  if (path[0]?.next === "property" && path.length < 4 && propertyQuestions[next]) {
    return propertyQuestions[next];
  }
  if (next in questions) return questions[next as Question];
  const format = next as Result;
  if (path.length === 3) return scope[format];
  if (path.length === total) return null;

  const theme = themes[path[0].next as keyof typeof themes];
  function choices(topic: string, text: string, options: string[], exclusive?: string): GuideQuestion {
    const labels = exclusive ? [...options, exclusive] : options;
    return { topic, text, exclusive, options: labels.map(label => [label, format] as const) };
  }

  if (path.length === 4) {
    return choices("Público", theme.audience, theme.people, "Ainda estou definindo");
  }
  if (path.length === 5) {
    const tools = format === "store"
      ? ["Pagamento online", "Cálculo de frete", "Controle de estoque", "WhatsApp"]
      : theme.tools;
    const prompt = format === "store" ? "O que vamos conectar à sua loja?"
      : format === "blog" ? "Como você quer manter contato com os leitores?"
      : path[0].next === "property" ? "Quais ferramentas vão ajudar na busca e nas visitas?"
      : path[0].next === "contacts" ? "Como sua equipe quer receber e organizar os contatos?"
      : "Quais ferramentas você quer conectar ao projeto?";
    return choices("Integrações", prompt, tools, noTools);
  }
  if (path.length === 6) {
    const tools = path[5].labels;
    const prompt = tools.includes(noTools) ? "Vamos focar no conteúdo. O que você já tem?"
      : tools.length > 1 ? "Anotei as integrações. Quais materiais já estão prontos?"
      : "E para montar a página, o que você já tem em mãos?";
    return choices("Materiais", prompt, ["Logo e identidade visual", ...theme.assets, "Site atual para reformular"], noAssets);
  }
  const intro = path[6].labels.includes(noAssets) ? "Vamos começar do zero." : "Já temos um ponto de partida!";
  return choices("Prazo desejado", `${intro} Quando você quer ${launches[format]}?`,
    ["Em até 2 semanas", "Em 3 a 4 semanas", "Em 1 a 2 meses", "Daqui a mais de 2 meses", "Ainda não tenho uma data"]);
}
