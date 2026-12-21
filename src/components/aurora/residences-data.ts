export type AuroraPlanMetric = { label: string; area: number; x: number; y: number };
export type AuroraResidence = {
  id: "garden" | "terraco" | "horizonte"; name: string; area: number; suites: string; parking: string;
  title: string; description: string; details: string[]; outdoor: string;
  metrics: AuroraPlanMetric[];
};

// Illustrative area allocation for the portfolio concept, not measured drawings.
export const auroraResidences: AuroraResidence[] = [
  {
    id: "garden", name: "Garden", area: 128, suites: "2 suítes", parking: "2 vagas",
    title: "Seu jardim, seu tempo.",
    description: "O aconchego de uma casa com a liberdade de estar ao ar livre. Living integrado e um jardim privativo para cultivar os dias do seu jeito.",
    details: ["Jardim privativo", "Living e cozinha integrados", "Suíte principal voltada para o verde"], outdoor: "Jardim privativo",
    metrics: [
      { label: "Suíte principal", area: 23, x: 27, y: 18 },
      { label: "Suíte 2", area: 16.5, x: 64, y: 18 },
      { label: "Living e jantar", area: 31, x: 39, y: 48 },
      { label: "Cozinha", area: 11, x: 64, y: 48 },
      { label: "Apoio e circulação", area: 14.5, x: 59, y: 30 },
      { label: "Terraço e jardim", area: 32, x: 50, y: 81 },
    ],
  },
  {
    id: "terraco", name: "Terraço", area: 168, suites: "3 suítes", parking: "2 vagas",
    title: "Mais espaço para os encontros.",
    description: "Uma varanda que vira sala, uma mesa que sempre cabe mais um. Ambientes amplos e bem conectados para receber sem abrir mão da privacidade.",
    details: ["Terraço social amplo", "Três suítes independentes", "Integração entre estar e jantar"], outdoor: "Terraço aberto",
    metrics: [
      { label: "Suíte principal", area: 26, x: 20, y: 24 },
      { label: "Suíte 2", area: 18.5, x: 42, y: 24 },
      { label: "Suíte 3", area: 16, x: 62, y: 24 },
      { label: "Living e jantar", area: 38, x: 42, y: 58 },
      { label: "Cozinha", area: 13, x: 80, y: 53 },
      { label: "Apoio e circulação", area: 18.5, x: 48, y: 41 },
      { label: "Terraço", area: 38, x: 50, y: 85 },
    ],
  },
  {
    id: "horizonte", name: "Horizonte", area: 218, suites: "4 suítes", parking: "3 vagas",
    title: "O horizonte faz parte da casa.",
    description: "Uma residência no último pavimento, com terraço panorâmico e espaços para reunir todas as gerações. A paisagem acompanha os momentos mais simples.",
    details: ["Terraço panorâmico", "Quatro suítes", "Ambientes sociais generosos"], outdoor: "Terraço panorâmico",
    metrics: [
      { label: "Suíte principal", area: 28, x: 22, y: 23 },
      { label: "Suíte 2", area: 19, x: 42, y: 23 },
      { label: "Suíte 3", area: 19, x: 61, y: 23 },
      { label: "Suíte 4", area: 17, x: 77, y: 23 },
      { label: "Living e jantar", area: 49, x: 55, y: 56 },
      { label: "Cozinha", area: 15, x: 24, y: 56 },
      { label: "Apoio e circulação", area: 25, x: 44, y: 38 },
      { label: "Terraço", area: 46, x: 58, y: 85 },
    ],
  },
];

export function formatAuroraArea(area: number) {
  return `${new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 }).format(area)} m²`;
}
