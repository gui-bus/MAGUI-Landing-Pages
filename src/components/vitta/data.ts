import { vittaAssetVersion } from "./asset-version";

import {
  CalendarCheck,
  ChartLineUp,
  CheckCircle,
  Drop,
  FirstAidKit,
  Heartbeat,
  Leaf,
  Needle,
  ShieldCheck,
  Sparkle,
  SunHorizon,
  Waves,
  ActivityIcon,
} from "@phosphor-icons/react/ssr";

export const brand = {
  name: "VITTA",
  email: "contato@clinicavitta.com.br",
  phone: "+55 11 96872-4100",
  address: "Alameda Lorena, 1822 - Jardins, São Paulo",
};

export const links = {
  whatsapp:
    "https://wa.me/5511968724100?text=Olá%2C%20VITTA.%20Quero%20agendar%20uma%20avaliação%20para%20a%20saúde%20da%20pele.",
  instagram: "https://www.instagram.com/clinicavitta",
  location:
    "https://www.google.com/maps/search/?api=1&query=Alameda%20Lorena%201822%20Jardins%20Sao%20Paulo",
};

export { vittaAssetVersion };
const asset = (filename: string) => `/images/vitta/${filename}?v=${vittaAssetVersion}`;

export const images = {
  hero: asset("campaign-portrait.webp"),
  heroSecondary: asset("campaign-treatment.webp"),
  products: asset("campaign-products.webp"),
  wallpaper: asset("campaign-clinic.webp"),
  team: asset("campaign-team.webp"),
  consultation: asset("campaign-consultation.webp"),
  sensitive: asset("care-sensitive.webp"),
  firmness: asset("care-firmness.webp"),
  tone: asset("care-skin-tone.webp"),
  expression: asset("care-natural-expression.webp"),
  logoDark: asset("logo-dark.svg"),
  logoLight: asset("logo-light.svg"),
};

export const nav = [
  { label: "Pele", href: "#pele" },
  { label: "Protocolos", href: "#protocolos" },
  { label: "Método", href: "#metodo" },
  { label: "Clínica", href: "#clinica" },
  { label: "Produtos", href: "#produtos" },
  { label: "Agenda", href: "#agenda" },
];

export const heroMetrics = [
  { value: "360°", label: "pele, rotina, histórico e ambiente" },
  { value: "4 etapas", label: "preparo, protocolo, retorno e manutenção" },
  { value: "30 dias", label: "primeira revisão para ajuste de conduta" },
];

export const marquee = [
  "mapa de tolerância cutânea",
  "sinais de inflamação silenciosa",
  "ritmo de renovação celular",
  "prioridade clínica antes da queixa",
  "estabilidade antes da tecnologia",
  "rotina real de manutenção",
  "estratégia perene de alta performance",
];

export const skinPillars = [
  {
    icon: Drop,
    title: "Sustentação da Barreira",
    text: "Restabelecimento da integridade lipídica e dos níveis hidrodinâmicos primários, devolvendo tolerância imunológica à pele antes de qualquer estímulo invasivo.",
  },
  {
    icon: ShieldCheck,
    title: "Modulação Inflamatória",
    text: "Gerenciamento sutil de eritemas, sensibilidade crônica e estresse oxidativo, neutralizando os gatilhos biológicos que aceleram o envelhecimento celular.",
  },
  {
    icon: SunHorizon,
    title: "Cromatismo e Fotoproteção",
    text: "Clareamento adaptativo e controle melanogênico progressivo. Uma abordagem realista que trata hiperpigmentações sem rebote e sem agredir o tecido.",
  },
  {
    icon: Waves,
    title: "Refino de Textura",
    text: "Renovação celular microfluídica e tecnologias não ablativas que reestruturam o relevo cutâneo, suavizando poros e linhas sem comprometer a estabilidade orgânica.",
  },
  {
    icon: ActivityIcon,
    title: "Arquitetura Dérmica",
    text: "Estímulo direcionado à matriz extracelular através de bioestimuladores de última geração, preservando os vetores naturais de firmeza e elasticidade do rosto.",
  },
  {
    icon: Leaf,
    title: "Longevidade Celular",
    text: "Programas personalizados de manutenção biológica que blindam os níveis de colágeno e sustentam o viço em ciclos perenes e de alta previsibilidade.",
  },
];

export const protocols = [
  {
    title: "Reset de pele sensível",
    tag: "barreira",
    text: "Para peles reativas, ressecadas ou inflamadas. A VITTA reduz a irritação, reorganiza a rotina e devolve a tolerância cutânea.",
  },
  {
    title: "Glow clínico",
    tag: "viço",
    text: "Hidratação profunda, limpeza, antioxidantes e procedimentos leves para uma pele descansada e sem efeito artificial.",
  },
  {
    title: "Firmeza progressiva",
    tag: "colágeno",
    text: "Bioestimuladores e tecnologias combinadas para melhorar a sustentação, o contorno e a qualidade global da derme.",
  },
  {
    title: "Manchas sob controle",
    tag: "tom",
    text: "Plano gradual para melasma, marcas pós-inflamatórias e dano solar, com acompanhamento contínuo fora da cabine.",
  },
  {
    title: "Natural lift",
    tag: "expressão",
    text: "Injetáveis conservadores para suavizar linhas e preservar o movimento, a identidade e a proporção facial.",
  },
];

export const method = [
  [
    "01",
    "Escuta e histórico",
    "Entendemos a pele, o sono, o estresse, a exposição solar, a rotina, os medicamentos e as experiências anteriores.",
  ],
  [
    "02",
    "Mapa fotografado",
    "Registramos textura, manchas, sensibilidade, flacidez e assimetrias para orientar escolhas reais.",
  ],
  [
    "03",
    "Preparo da pele",
    "Antes de qualquer procedimento, ajustamos a barreira, os ativos e os cuidados para aumentar a segurança e a resposta.",
  ],
  [
    "04",
    "Protocolo por fases",
    "Combinamos tecnologia, injetáveis e skincare em intervalos que respeitam a recuperação e o resultado.",
  ],
  [
    "05",
    "Retorno e manutenção",
    "Avaliamos a evolução, ajustamos a rotina e definimos o calendário de cuidados para os próximos meses.",
  ],
];

export const technologies = [
  {
    icon: Sparkle,
    title: "Laser e luz",
    text: "Textura, poros, manchas e estímulo de colágeno com parâmetros milimetricamente escolhidos para cada fototipo.",
  },
  {
    icon: Needle,
    title: "Injetáveis precisos",
    text: "Toxina, skinbooster, preenchimento e bioestimulação com doses moderadas e objetivo clínico claro.",
  },
  {
    icon: Heartbeat,
    title: "Recuperação assistida",
    text: "LED, cuidados pós-procedimento e comunicação próxima para reduzir a ansiedade e acelerar o conforto.",
  },
  {
    icon: ChartLineUp,
    title: "Evolução medida",
    text: "Comparativos fotográficos e revisões programadas para acompanhar a resposta real, não apenas promessas.",
  },
];

export const principles = [
  {
    icon: CalendarCheck,
    title: "Agenda sem pressa",
    text: "Consulta longa para diagnóstico e explicação detalhada antes de qualquer decisão estética.",
  },
  {
    icon: ShieldCheck,
    title: "Critério clínico",
    text: "Indicamos o que faz sentido para a pele agora, inclusive quando o melhor caminho é esperar.",
  },
  {
    icon: FirstAidKit,
    title: "Plano integrativo",
    text: "Cabine, injetáveis, tecnologias e rotina diária trabalham em sinergia, em vez de competir.",
  },
  {
    icon: CheckCircle,
    title: "Naturalidade",
    text: "O resultado precisa transmitir descanso, saúde e vitalidade, evitando mudanças bruscas ou artificiais no rosto.",
  },
];

export const products = [
  {
    category: "barreira",
    title: "Limpadores e reparadores",
    text: "Produtos escolhidos para reduzir o atrito, preservar a hidratação e preparar a pele para responder melhor aos protocolos.",
  },
  {
    category: "ativos",
    title: "Séruns de tratamento",
    text: "Antioxidantes, renovadores e calmantes indicados conforme a sensibilidade, as manchas, a textura e a fase do plano.",
  },
  {
    category: "proteção",
    title: "Fotoproteção diária",
    text: "Filtros e complementos para manter o resultado, controlar a pigmentação e proteger a pele entre as consultas.",
  },
];
