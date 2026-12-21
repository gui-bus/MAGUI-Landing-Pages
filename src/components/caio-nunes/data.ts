export const caioWhatsappNumber = "5500000000000";
export const caioWhatsappMessage = "Oi, Caio! Estou procurando meu primeiro imóvel e quero entender por onde começar.";
export const caioWhatsappHref = (message = caioWhatsappMessage) => `https://wa.me/${caioWhatsappNumber}?text=${encodeURIComponent(message)}`;

export const caioNav = [
  { href: "#imoveis", label: "Imóveis" },
  { href: "#sobre", label: "Sobre o Caio" },
  { href: "#seu-plano", label: "Seu plano" },
  { href: "#minha-casa-minha-vida", label: "Financiamento" },
  { href: "#duvidas", label: "Dúvidas" },
];

export const housingSource = "https://www.gov.br/cidades/pt-br/acesso-a-informacao/acoes-e-programas/habitacao/programa-minha-casa-minha-vida/mcmv-fgts";

export const caioProperties = [
  {
    id: "CN-101", name: "Apê Raízes", city: "São Paulo", district: "Vila Matilde",
    photos: [
      { src: "raizes-sala", alt: "Sala com sofá claro, marcenaria e varanda" },
      { src: "raizes-cozinha", alt: "Cozinha com bancada para refeições e armários verdes" },
    ],
    area: 52, bedrooms: 2, price: 265000,
    description: "A varanda prolonga a sala e a cozinha tem uma bancada para as refeições do dia a dia. O segundo quarto também funciona como escritório.",
  },
  {
    id: "CN-102", name: "Viva Campestre", city: "Santo André", district: "Campestre",
    photos: [
      { src: "campestre-fachada", alt: "Fachada em tons de terracota com varandas e árvores" },
      { src: "campestre-sala", alt: "Sala integrada à varanda com vista para as árvores" },
    ],
    area: 47, bedrooms: 2, price: 239000,
    description: "A sala se abre para a varanda com vista para as árvores. Na visita, vamos conferir a luz nos quartos e percorrer o caminho até o transporte público.",
  },
  {
    id: "CN-103", name: "Ipê Azul", city: "Guarulhos", district: "Macedo",
    photos: [
      { src: "ipe-sala", alt: "Sala compacta com cozinha aberta e varanda" },
      { src: "ipe-fachada", alt: "Fachada branca e azul com jardim na entrada" },
    ],
    area: 36, bedrooms: 1, price: 198000,
    description: "A cozinha aberta deixa espaço para uma mesa de jantar junto à varanda. No quarto separado, cabe um armário de parede inteira.",
  },
  {
    id: "CN-104", name: "Pátio da Praça", city: "São Paulo", district: "Saúde",
    photos: [
      { src: "praca-fachada", alt: "Entrada do prédio em uma rua arborizada" },
      { src: "praca-quarto", alt: "Quarto com cabeceira de madeira e vista para as árvores" },
    ],
    area: 43, bedrooms: 1, price: 289000,
    description: "O quarto dá para a copa das árvores. A sala tem espaço para um sofá de três lugares e uma bancada de trabalho perto da janela.",
  },
  {
    id: "CN-105", name: "Sol da Tarde", city: "Santo André", district: "Vila Assunção",
    photos: [
      { src: "sol-sala", alt: "Sala iluminada pelo sol da tarde com vista para a cidade" },
      { src: "sol-escritorio", alt: "Escritório com estante e bancada junto à janela" },
    ],
    area: 72, bedrooms: 3, price: 375000,
    description: "Dois quartos ficam no corredor da área íntima. O terceiro, hoje usado como escritório, recebe luz natural por uma janela ampla.",
  },
  {
    id: "CN-106", name: "Copa Verde", city: "Guarulhos", district: "Vila Augusta",
    photos: [
      { src: "copa-jantar", alt: "Mesa redonda de jantar junto à janela" },
      { src: "copa-quarto", alt: "Quarto de casal com janelas de canto" },
    ],
    area: 61, bedrooms: 2, price: 315000,
    description: "A mesa de jantar fica junto à janela da cozinha. No quarto principal, as janelas de canto trazem luz de duas direções.",
  },
] as const;

export const formatPrice = (value: number) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 }).format(value);
