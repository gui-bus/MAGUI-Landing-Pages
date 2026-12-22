export const shinobiBrand = {
  logo: "/images/shinobi/logo.webp",
  icon: "/images/shinobi/logo-icon.webp",
};

export const shinobiWhatsappHref =
  "https://wa.me/5500000000000?text=Oi%2C%20SHINOBI.%20Quero%20fazer%20um%20pedido.";

export const shinobiNav = [
  { label: "Clãs", href: "#clas" },
  { label: "Sabores", href: "#sabores" },
  { label: "Kit degustação", href: "#pedido" },
  { label: "A Shinobi", href: "#manifesto" },
  { label: "Dúvidas", href: "#duvidas" },
];

export const flavors = [
  {
    slug: "maca-verde", name: "Maçã verde", accent: "#b3ee38",
    description: "Acidez de maçã verde na primeira golada, com um final leve e refrescante.",
  },
  {
    slug: "morango", name: "Morango", accent: "#ff6378",
    description: "A doçura do morango maduro com um toque ácido no final.",
  },
  {
    slug: "abacaxi", name: "Abacaxi", accent: "#ffca37",
    description: "Abacaxi bem gelado, com acidez marcante e um toque doce tropical.",
  },
  {
    slug: "acai", name: "Açaí", accent: "#d28aff",
    description: "Sabor encorpado de açaí, com notas terrosas e um final persistente.",
  },
  {
    slug: "melancia", name: "Melancia", accent: "#ff5353",
    description: "Melancia suculenta, com doçura suave e uma sensação de frescor a cada gole.",
  },
  {
    slug: "pessego", name: "Pêssego", accent: "#ff993d",
    description: "Aroma de pêssego maduro e sabor delicado, com um final aveludado.",
  },
].map(flavor => ({ ...flavor, path: `/images/shinobi/bebidas/${flavor.slug}` }));

export type Flavor = (typeof flavors)[number];

export const products = [
  ...flavors.map(({ name }) => ({ name, cans: 1 })),
  { name: "Kit degustação (6 sabores)", cans: flavors.length },
];

export function price(count: number) {
  return (count * 990 / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
