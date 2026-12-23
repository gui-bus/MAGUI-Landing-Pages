import { visibleSections, type SectionEntry } from "@/components/sections/registry";

export type NicheSlug = "imobiliario" | "saude" | "gastronomia" | "servicos";

export type NicheConfig = {
  slug: NicheSlug;
  industry: string;
  name: string;
  seoTitle: string;
  seoDescription: string;
  headline: string;
  emphasis: string;
  lead: string;
  highlights: string[];
  whatsappText: string;
};

export const niches: NicheConfig[] = [
  {
    slug: "imobiliario",
    industry: "Imobiliário",
    name: "Mercado Imobiliário",
    seoTitle: "MAGUI.studio | Landing pages para o mercado imobiliário",
    seoDescription:
      "Criamos landing pages e experiências digitais para empreendimentos, lançamentos, imobiliárias e corretores captarem leads qualificados.",
    headline: "Landing pages para o mercado",
    emphasis: "imobiliário.",
    lead: "Projetos sob medida para lançamentos, empreendimentos e corretores apresentarem plantas, localização e diferenciais com foco em captação de leads.",
    highlights: [
      "Apresentação interativa de plantas e tipologias",
      "Narrativa visual alinhada ao padrão do empreendimento",
      "Captação direta para WhatsApp e CRM",
    ],
    whatsappText:
      "Olá, MAGUI.studio! Gostaria de conversar sobre uma landing page para o mercado imobiliário.",
  },
  {
    slug: "saude",
    industry: "Saúde",
    name: "Clínicas e Saúde",
    seoTitle: "MAGUI.studio | Landing pages para clínicas e saúde",
    seoDescription:
      "Desenvolvemos landing pages para clínicas odontológicas, de estética, médicas e veterinárias que transmitem autoridade e geram agendamentos.",
    headline: "Landing pages para clínicas e",
    emphasis: "saúde.",
    lead: "Páginas claras, acolhedoras e confiáveis para apresentar tratamentos, equipe e estrutura, facilitando o primeiro agendamento pelo WhatsApp.",
    highlights: [
      "Posicionamento de autoridade e acolhimento",
      "Explicação clara de tratamentos e protocolos",
      "Fluxo direto para agendamento de avaliações",
    ],
    whatsappText:
      "Olá, MAGUI.studio! Gostaria de conversar sobre uma landing page para clínica ou área da saúde.",
  },
  {
    slug: "gastronomia",
    industry: "Gastronomia",
    name: "Gastronomia",
    seoTitle: "MAGUI.studio | Landing pages para gastronomia e restaurantes",
    seoDescription:
      "Criamos landing pages para restaurantes, confeitarias, marcas de alimentos e bebidas com foco em cardápio, encomendas e experiência de marca.",
    headline: "Landing pages para marcas de",
    emphasis: "gastronomia.",
    lead: "Experiências sensoriais que valorizam pratos, cardápios e encomendas, aproximando clientes da sua loja física ou canal de pedidos.",
    highlights: [
      "Destaque fotográfico para produtos e cardápios",
      "Ferramentas interativas para pedidos e encomendas",
      "Integração direta com WhatsApp e delivery",
    ],
    whatsappText:
      "Olá, MAGUI.studio! Gostaria de conversar sobre uma landing page para gastronomia.",
  },
  {
    slug: "servicos",
    industry: "Serviços",
    name: "Serviços e Negócios",
    seoTitle: "MAGUI.studio | Landing pages para serviços e negócios",
    seoDescription:
      "Projetamos landing pages sob medida para empresas de energia solar, serviços especializados, varejo e marcas autorais gerarem mais orçamentos.",
    headline: "Landing pages para serviços e",
    emphasis: "negócios.",
    lead: "Estrutura estratégica para explicar serviços complexos com clareza, construir confiança e transformar visitas em pedidos de orçamento.",
    highlights: [
      "Comunicação objetiva de diferenciais e processos",
      "Design sob medida para a identidade da marca",
      "Performance, SEO técnico e foco em conversão",
    ],
    whatsappText:
      "Olá, MAGUI.studio! Gostaria de conversar sobre uma landing page para o meu negócio.",
  },
];

export const nicheMap = Object.fromEntries(
  niches.map((niche) => [niche.slug, niche]),
) as Record<string, NicheConfig>;

export function getNicheByIndustry(industry: string): NicheConfig | undefined {
  return niches.find((niche) => niche.industry === industry);
}

export function getProjectsByNiche(niche: NicheConfig): SectionEntry[] {
  return visibleSections.filter((section) => section.industry === niche.industry);
}
