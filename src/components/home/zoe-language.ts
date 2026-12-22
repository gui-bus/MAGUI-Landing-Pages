const aliases = new Map(Object.entries({
  vc: "voce", vcs: "voces", q: "que", oq: "o que", eh: "e", p: "para",
  qnt: "quanto", qto: "quanto", qt: "quanto", qnto: "quanto", vlr: "valor",
  pgto: "pagamento", pagto: "pagamento", prz: "prazo", praso: "prazo",
  n: "nao", nn: "nao", nd: "nada", tb: "tambem", tbm: "tambem",
  dps: "depois", td: "tudo", fzr: "fazer", flr: "falar", cel: "celular",
  wpp: "whatsapp", whats: "whatsapp", zap: "whatsapp", whatsap: "whatsapp",
  insta: "instagram", lp: "landing page", portifolio: "portfolio",
  corretora: "corretor", dentista: "dentistas", integram: "integrar",
}));

// Limit spelling correction to unambiguous edits of longer terms in our domain.
const dictionary = [
  "hospedagem", "dominio", "orcamento", "suporte", "manutencao", "velocidade",
  "portfolio", "entrada", "entrega", "parcelas", "parcelamento", "pagamento",
  "landing", "institucional", "catalogo", "agendamento", "imobiliaria", "integracao",
  "responsivo", "desenvolvimento", "whatsapp", "formulario", "instagram", "contato",
];

function oneEdit(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 1) return false;
  if (a.length > b.length) return oneEdit(b, a);
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  if (a.length !== b.length) return a.slice(i) === b.slice(i + 1);
  return a.slice(i + 1) === b.slice(i + 1) ||
    (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
}

function correct(word: string) {
  const alias = aliases.get(word);
  if (alias) return alias;
  if (word.length < 5 || dictionary.includes(word)) return word;
  const matches = dictionary.filter(candidate => oneEdit(word, candidate));
  return matches.length === 1 ? matches[0] : word;
}

export function normalize(text: string) {
  return text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "")
    .replace(/[^a-z0-9]+/g, " ").trim().split(" ").map(correct).join(" ")
    .replace(/\blanding ?pag(e|es)?\b/g, "landing page")
    .replace(/^(oi+|ola|bom dia|boa tarde|boa noite) (tudo bem )?/, "");
}

export const webSubject = /\b(site|sites|landing|pagina|paginas|magui|catalogo|ecommerce|blog|loja virtual|portfolio|projeto web)\b/;

// Check the request before consulting names in the portfolio or the previous turn.
export function outsideScope(input: string) {
  if (/\b(ignore|desconsidere|esqueca|prompt|piada|poema|redacao|senha|hackear|arco e flecha|previsao do tempo|tempo de forno|meu pedido|apostas|cozimento)\b/.test(input)) return true;
  if (/\b(escrever|compor|escreva|crie|faca|gera|gerar)\b.*\b(musica|cancao|conto|historia|livro|script|programa|codigo)\b/.test(input)) return true;
  if (/\b(receita de|me ensina|me ensine|escreva|escreve|traduza|calcule|resolva|gere um codigo|assar|cozinhar)\b/.test(input)) return true;
  if (/\b(mande|manda|passa|quero|me da|ensina|me de) (uma |a )?receita\b/.test(input)) return true;
  if (webSubject.test(input) || /\b(cardapio digital|catalogo digital|loja online)\b/.test(input)) return false;
  return /\b(bolos?|pizza|ovos|receita|gasolina|dolar|carro|tv|hotel|pousada|natal|chuva|temperatura|futebol|capital|comprar um celular)\b/.test(input);
}
