export const floraWhatsappNumber = "5500000000000";
export const floraWhatsappMessage = "Oi, Flora! Quero visitar a loja e tirar uma dúvida sobre os produtos de jardinagem.";
export const contact = (message = floraWhatsappMessage) =>
  `https://wa.me/${floraWhatsappNumber}?text=${encodeURIComponent(message)}`;

export const links = [
  ["loja", "Setores"], ["sementes", "Sementes"], ["ferramentas", "Ferramentas"], ["servicos", "Serviços"], ["visita", "A loja"],
] as const;

export const aisles = [
  { name: "Plantas", items: [
    ["pendentes", "Pendentes", "Jiboia, colar-de-pérolas e samambaia", "Para prateleiras altas e vasos suspensos."],
    ["monstera", "Tropicais", "Costela-de-adão, palmeira-ráfis e filodendro", "Folhas largas para ambientes com luz indireta."],
    ["cactos", "Cactos e suculentas", "Mandacaru, cacto-bola e rosa-de-pedra", "Várias formas e tamanhos para o canto mais ensolarado."],
  ]},
  { name: "Flores", items: [
    ["orquideas", "Orquídeas", "Phalaenopsis, dendróbio e chuva-de-ouro", "Compare as hastes e escolha entre flores abertas e botões."],
    ["flores", "Flores de vaso", "Gérberas, margaridas e crisântemos", "Cores que mudam com a estação, para presentear ou levar para casa."],
    ["canteiro", "Flores de jardim", "Dálias, primaveras e hibiscos", "Para canteiros, cercas e varandas com bastante sol."],
  ]},
  { name: "Vasos", items: [
    ["barro", "Barro natural", "Bacias, cuias e vasos de terracota", "O barro poroso facilita a evaporação da água."],
    ["esmalte", "Cerâmica esmaltada", "Cachepôs, cilindros e vasos de mesa", "Traga a medida do vaso de cultivo para conferir o encaixe."],
    ["granilite", "Granilite", "Jardineiras e vasos de piso", "Compare diâmetros e alturas para compor grupos de vasos."],
  ]},
  { name: "Horta", items: [
    ["horta", "Mudas de temperos", "Alecrim, hortelã e manjericão", "Para ter folhas frescas perto da cozinha."],
    ["tomate", "Sementes de horta", "Tomate-cereja, rúcula e alface", "Comece com uma variedade que se adapte ao sol da sua varanda."],
    ["girassol", "Sementes de flores", "Girassol, zínia e capuchinha", "Escolha pelo porte adulto da planta e pela época de semeadura."],
  ]},
  { name: "Jardinagem", items: [
    ["ferramentas", "Ferramentas", "Pás, tesouras de poda, rastelos e luvas", "Teste o peso e a pegada das ferramentas na loja."],
    ["substratos", "Substratos e adubos", "Casca de pinus, perlita, húmus e argila expandida", "A equipe ajuda a escolher a mistura para cada espécie."],
    ["rega", "Rega", "Regadores, borrifadores e mangueiras", "Do bico fino para vasos pequenos ao esguicho para o quintal."],
  ]},
];
