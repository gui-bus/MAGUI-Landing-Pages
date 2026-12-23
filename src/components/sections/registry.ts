import type { projectComponents } from "./project-components";
import caioNunesCover from "../../../public/images/caio-nunes/project-cover.webp";
import helenaDuarteCover from "../../../public/images/helena-duarte/project-cover.webp";
import havenCover from "../../../public/images/haven/project-cover.webp";

export type SectionEntry = {
  aliases?: string[];
  category: string;
  cardImage?: string;
  description: string;
  goal: string;
  index: string;
  industry: string;
  projectType: string;
  seoDescription?: string;
  seoTitle?: string;
  slug: keyof typeof projectComponents;
  tags: string[];
  title: string;
  visible: boolean;
};

export const sections: SectionEntry[] = [
  {
    index: "24",
    slug: "aurora",
    title: "Aurora",
    description: "Um residencial em Camburi apresentado por uma experiência digital imersiva, com identidade própria, plantas humanizadas e arquitetura integrada à paisagem.",
    category: "Landing Pages",
    cardImage: "/images/aurora/project-cover.webp",
    industry: "Imobiliário",
    projectType: "Empreendimento residencial",
    seoTitle: "MAGUI.studio | Aurora",
    seoDescription: "Aurora: residencial em Camburi, com arquitetura integrada à natureza, residências de 128 a 218 m² e uma experiência digital criada pela MAGUI.studio.",
    goal: "Apresentar um empreendimento residencial com narrativa visual, exploração de plantas e navegação fluida entre arquitetura, espaços e localização.",
    tags: ["Empreendimento", "Arquitetura", "Experiência digital"],
    visible: true,
  },
  {
    index: "23",
    slug: "caio-nunes",
    title: "Caio Nunes",
    description: "Corretor especializado no primeiro imóvel em São Paulo e região, com orientação próxima e um caminho explicado do começo às chaves.",
    category: "Landing Pages",
    cardImage: caioNunesCover.src,
    industry: "Imobiliário",
    projectType: "Especialista no primeiro imóvel",
    seoTitle: "MAGUI.studio | Caio Nunes",
    seoDescription: "Caio Nunes: seu parceiro na compra do primeiro imóvel em São Paulo e região, com opções de apartamentos, orientação sobre o Minha Casa, Minha Vida e atendimento pessoal.",
    goal: "Aproximar a conquista do primeiro imóvel com informação clara, planejamento e atendimento acolhedor.",
    tags: ["Primeiro imóvel", "Minha Casa, Minha Vida", "Planejamento"],
    visible: true,
  },
  {
    index: "22",
    slug: "helena-duarte",
    title: "Helena Duarte",
    description: "Curadoria imobiliária em Curitiba, com seleção de imóveis, atendimento pessoal e um olhar atento para cada novo começo.",
    category: "Landing Pages",
    cardImage: helenaDuarteCover.src,
    industry: "Imobiliário",
    projectType: "Corretora de imóveis",
    seoTitle: "MAGUI.studio | Helena Duarte",
    seoDescription: "Helena Duarte: curadoria imobiliária em Curitiba com 14 anos de experiência, seleção de casas e apartamentos, imóveis na planta e atendimento personalizado.",
    goal: "Transformar a busca por um imóvel em uma experiência de curadoria, confiança e contato personalizado.",
    tags: ["Curadoria imobiliária", "Imóveis", "Atendimento pessoal"],
    visible: true,
  },
  {
    index: "01",
    slug: "nacho-libre",
    aliases: ["landing-02-nacho-libre"],
    title: "Nacho Libre",
    description:
      "Uma taqueria inspirada na luta livre mexicana, com cardápio ilustrado e rodízio para compartilhar.",
    category: "Landing Pages",
    cardImage: "/images/nacho-libre/project-cover.webp",
    industry: "Gastronomia",
    projectType: "Restaurante mexicano",
    seoTitle: "MAGUI.studio | Nacho Libre",
    seoDescription:
      "Conheça a cozinha mexicana do Nacho Libre, explore os pratos da casa e confira o rodízio, os horários e o endereço.",
    goal: "Apresentar a cozinha e o ambiente do Nacho Libre e ajudar o visitante a planejar a visita.",
    tags: ["Cardápio", "Rodízio", "Experiência de marca"],
    visible: true,
  },
  {
    index: "02",
    slug: "vitta",
    aliases: ["landing-03-cosmetico-essencial"],
    title: "VITTA",
    description:
      "Clínica de estética focada em saúde da pele, protocolos personalizados e acompanhamento.",
    category: "Landing Pages",
    cardImage: "/images/vitta/project-cover.webp?v=c92729131483",
    industry: "Saúde",
    projectType: "Clínica de pele e estética",
    seoTitle: "MAGUI.studio | VITTA",
    seoDescription:
      "Landing page da VITTA para clínica de estética, com foco em saúde da pele, protocolos personalizados e posicionamento de autoridade.",
    goal: "Comunicar confiança, cuidado e protocolos personalizados para consultas de alto valor.",
    tags: ["Clínica", "Tratamentos", "Autoridade"],
    visible: true,
  },
  {
    index: "03",
    slug: "pulse",
    aliases: ["landing-05-pulse"],
    title: "Pulse",
    description:
      "Marca premium de roupas fitness para homens e mulheres com tecnologia, performance e estilo.",
    category: "Landing Pages",
    cardImage: "/images/pulse/project-cover.webp",
    industry: "Serviços",
    projectType: "Marca esportiva premium",
    seoTitle: "MAGUI.studio | Pulse",
    seoDescription:
      "Conheça a landing page da Pulse, marca de moda fitness premium com tecnologia têxtil, performance e visual editorial criado pela MAGUI.studio.",
    goal: "Apresentar coleções, tecnologia têxtil e compra assistida com visual editorial.",
    tags: ["Lookbook", "E-commerce", "Performance"],
    visible: false,
  },
  {
    index: "04",
    slug: "kroma",
    aliases: ["landing-11-energia-solar-industrial"],
    title: "KROMA",
    description:
      "Painéis solares, inversores, baterias e projetos completos para uso residencial, comercial e industrial.",
    category: "Landing Pages",
    cardImage: "/images/kroma/project-cover.webp",
    industry: "Serviços",
    projectType: "Soluções solares",
    seoTitle: "MAGUI.studio | KROMA",
    seoDescription:
      "Conheça os projetos de energia solar da KROMA para casas, comércios e indústrias, da escolha dos equipamentos ao monitoramento da geração.",
    goal: "Explicar projetos completos de energia solar para residências, empresas e indústrias.",
    tags: ["Energia solar", "B2B", "Sustentabilidade"],
    visible: true,
  },
  {
    index: "05",
    slug: "la-creme",
    aliases: ["landing-16-confeitaria-la-creme"],
    title: "La Crème",
    description:
      "Confeitaria artesanal com vitrine sazonal, encomendas e doces autorais.",
    category: "Landing Pages",
    cardImage: "/images/lacreme/project-cover.webp",
    industry: "Gastronomia",
    projectType: "Confeitaria artesanal",
    seoTitle: "MAGUI.studio | La Crème",
    seoDescription:
      "Conheça a La Crème, confeitaria artesanal com vitrine sazonal, doces autorais e encomendas sob medida em uma experiência criada pela MAGUI.studio.",
    goal: "Valorizar vitrine, encomendas e doces autorais com apelo sensorial.",
    tags: ["Confeitaria", "Encomendas", "Produtos autorais"],
    visible: true,
  },
  {
    index: "06",
    slug: "shinobi",
    aliases: ["landing-21-shinobi"],
    title: "SHINOBI",
    description:
      "Conheça os seis sabores do energético Shinobi, explore os rótulos e monte seu pedido com latas individuais ou com o kit degustação.",
    category: "Landing Pages",
    cardImage: "/images/shinobi/project-cover.webp",
    industry: "Gastronomia",
    projectType: "Energético",
    seoTitle: "MAGUI.studio | SHINOBI",
    seoDescription:
      "Descubra os seis sabores do energético Shinobi, consulte os rótulos e monte seu pedido de latas de 269 ml ou do kit degustação pelo WhatsApp.",
    goal: "Construir universo de marca, sabores e compra direta para um público jovem.",
    tags: ["Lançamento", "Produto", "Marca conceitual"],
    visible: true,
  },
  {
    index: "07",
    slug: "bites",
    aliases: ["landing-10-viagem-privada", "vector-advisory"],
    title: "BITES",
    description:
      "Dez sabores de salgadinhos fritos e assados, com calculadora de porções para festas e pedidos pela Mavelli.",
    category: "Landing Pages",
    cardImage: "/images/bites/project-cover.webp",
    industry: "Gastronomia",
    projectType: "Salgadinhos para festas",
    seoTitle: "MAGUI.studio | Bites",
    seoDescription:
      "Conheça os oito salgadinhos fritos e os dois assados da Bites. Calcule as porções para sua festa e faça seu pedido na Mavelli.",
    goal: "Apresentar os sabores e facilitar as encomendas de salgadinhos pela Mavelli.",
    tags: ["Salgadinhos", "Festas", "Encomendas"],
    visible: true,
  },
  {
    index: "08",
    slug: "sayeg-beauty-studio",
    aliases: ["landing-01-flagship-phone"],
    title: "Beatriz Sayeg",
    description:
      "Visagismo avançado e micropigmentação personalizada com posicionamento de luxo.",
    category: "Landing Pages",
    cardImage: "/images/sayeg/project-cover.webp",
    industry: "Saúde",
    projectType: "Especialista em visagismo",
    seoTitle: "MAGUI.studio | Beatriz Sayeg",
    seoDescription:
      "Conheça Beatriz Sayeg: visagismo avançado e micropigmentação personalizada com posicionamento de luxo e agendamento direto em projeto da MAGUI.studio.",
    goal: "Apresentar autoridade, especialidades e atendimento personalizado para gerar agendamentos.",
    tags: ["Visagismo", "Micropigmentação", "Marca pessoal"],
    visible: true,
  },
  {
    index: "09",
    slug: "powervet",
    title: "POWERVET",
    description:
      "Uma experiência digital que traduz o cuidado especializado com animais silvestres e exóticos. A identidade visual da POWERVET aproxima os tutores da equipe, apresenta a estrutura clínica e facilita o contato para agendamentos.",
    category: "Landing Pages",
    cardImage: "/images/powervet/project-cover.webp",
    industry: "Saúde",
    projectType: "Clínica veterinária especializada",
    seoTitle: "MAGUI.studio | POWERVET",
    seoDescription:
      "Conheça as espécies atendidas, os serviços e a estrutura da POWERVET, clínica veterinária de animais silvestres e exóticos. Solicite uma consulta pelo WhatsApp.",
    goal: "Transmitir autoridade médica, acolhimento e estrutura para gerar agendamentos.",
    tags: ["Veterinária", "Animais exóticos", "Agendamento"],
    visible: true,
  },
  {
    index: "10",
    slug: "flow",
    title: "FLOW",
    description:
      "Aquarismo marinho premium com equipamentos, corais, peixes ornamentais e orientação técnica.",
    category: "Landing Pages",
    cardImage: "/images/flow/project-cover.webp",
    industry: "Serviços",
    projectType: "Loja de aquarismo marinho",
    seoTitle: "MAGUI.studio | FLOW",
    seoDescription:
      "Explore os aquários marinhos da FLOW, conheça peixes, corais e equipamentos e planeje seu recife com orientação especializada.",
    goal: "Apresentar tecnologia, vida marinha e consultoria para montagem e evolução de reefs.",
    tags: ["Aquarismo marinho", "Reef", "Corais"],
    visible: true,
  },
  {
    index: "11",
    slug: "arco-odontologia",
    aliases: ["aura-estetica", "landing-07-banco-privado"],
    title: "ARCO",
    description:
      "Tecnologia e acolhimento se encontram em uma experiência digital pensada para a ARCO. A página apresenta os tratamentos com clareza, valoriza a equipe e o espaço da clínica e aproxima o paciente do primeiro agendamento.",
    category: "Landing Pages",
    cardImage: "/images/arco/project-cover.webp",
    industry: "Saúde",
    projectType: "Clínica odontológica",
    seoTitle: "MAGUI.studio | ARCO",
    seoDescription:
      "Conheça os tratamentos, a equipe e os ambientes da ARCO Odontologia. Explore casos da clínica e solicite uma avaliação pelo WhatsApp.",
    goal: "Comunicar cuidado humano, tecnologia e tratamentos odontológicos para gerar agendamentos.",
    tags: ["Odontologia", "Sorriso", "Agendamento"],
    visible: true,
  },
  {
    index: "12",
    slug: "dragon-tattoo",
    aliases: ["atlas-living", "landing-08-residencia-autoral"],
    title: "Dragon Tattoo",
    description:
      "Estúdio premium especializado em tatuagens orientais e japonesas autorais.",
    category: "Landing Pages",
    cardImage: "/images/dragon-tattoo/project-cover.webp",
    industry: "Serviços",
    projectType: "Estúdio de tatuagem oriental",
    seoTitle: "MAGUI.studio | Dragon Tattoo",
    seoDescription:
      "Conheça o Dragon Tattoo, estúdio premium de tatuagem oriental e japonesa autoral com foco em exclusividade e consultas qualificadas.",
    goal: "Comunicar exclusividade, tradição oriental e excelência técnica para gerar consultas qualificadas.",
    tags: ["Tatuagem oriental", "Arte japonesa", "Projetos autorais"],
    visible: false,
  },
  {
    index: "13",
    slug: "haven",
    title: "HAVEN",
    description:
      "Espaço especializado em cortes de cabelo e cuidados pessoais para pessoas autistas e neurodivergentes.",
    category: "Landing Pages",
    cardImage: havenCover.src,
    industry: "Serviços",
    projectType: "Espaço inclusivo de beleza",
    seoTitle: "MAGUI.studio | Haven",
    seoDescription:
      "Landing page da HAVEN para cortes de cabelo e cuidados pessoais com acolhimento, previsibilidade e atendimento humanizado para neurodivergentes.",
    goal: "Comunicar acolhimento, previsibilidade e atendimento humanizado para gerar confiança e agendamentos.",
    tags: ["Inclusão", "Autismo", "Atendimento humanizado"],
    visible: true,
  },
  {
    index: "14",
    slug: "step",
    aliases: ["prisma-fellows", "landing-12-educacao-executiva"],
    title: "STEP",
    description:
      "Estúdio técnico de sneaker care para manutenção, higienização, restauração e conservação de sneakers premium.",
    category: "Landing Pages",
    cardImage: "/images/step/project-cover.webp",
    industry: "Serviços",
    projectType: "Sneaker care premium",
    seoTitle: "MAGUI.studio | STEP",
    seoDescription:
      "Conheça o estúdio STEP, compare o antes e depois da limpeza e solicite uma avaliação para higienizar, restaurar ou conservar seu tênis.",
    goal: "Comunicar precisão técnica, conservação e resultado premium para sneakers de valor.",
    tags: ["Sneaker care", "Restauração", "Premium"],
    visible: true,
  },
  {
    index: "15",
    slug: "nivela-cold",
    aliases: ["landing-13-logistica-fria"],
    title: "Nivela Cold",
    description:
      "Logística fria com rastreabilidade, SLA e operação controlada.",
    category: "Landing Pages",
    industry: "Logística",
    projectType: "Logística fria",
    seoTitle: "MAGUI.studio | Nivela Cold",
    seoDescription:
      "Conheça a Nivela Cold: operação de logística fria com rastreabilidade em tempo real, SLA controlado e segurança para cargas sensíveis.",
    goal: "Comunicar controle operacional, rastreabilidade e confiança para cargas sensíveis.",
    tags: ["SLA", "Rastreabilidade", "Operação"],
    visible: false,
  },
  {
    index: "15",
    slug: "flora",
    aliases: ["nivela-cold", "landing-13-logistica-fria"],
    title: "Flora",
    description:
      "Explore as variedades do viveiro, compare vasos, escolha sementes e descubra os serviços da bancada de jardinagem.",
    category: "Landing Pages",
    cardImage: "/images/flora/project-cover.webp",
    industry: "Serviços",
    projectType: "Garden center premium",
    seoTitle: "MAGUI.studio | Flora",
    seoDescription:
      "Visite a Flora em São Paulo. Conheça as plantas, flores, sementes, ferramentas e vasos da loja e os serviços de replantio e montagem de hortas.",
    goal: "Apresentar os setores e incentivar visitas à loja física.",
    tags: ["Flores", "Garden center", "Jardinagem"],
    visible: true,
  },
  {
    index: "16",
    slug: "cazetv",
    title: "CazéTV",
    description: "Canal de transmissão esportiva e entretenimento digital.",
    category: "Landing Pages",
    cardImage: "/images/cazetv/project-cover.webp",
    industry: "Mídia & Entretenimento",
    projectType: "Canal de streaming",
    seoTitle: "MAGUI.studio | CazéTV",
    seoDescription: "Landing page conceitual da CazéTV com cronograma da Copa do Mundo 2026, transmissões esportivas ao vivo e entretenimento digital.",
    goal: "Engajar fãs com transmissões esportivas ao vivo e entretenimento.",
    tags: ["Streaming", "Esportes", "Entretenimento"],
    visible: false,
  },
];

export const visibleSections = sections.filter((section) => section.visible);

export const sectionMap = Object.fromEntries(
  sections.flatMap((section) => [
    [section.slug, section],
    ...(section.aliases ?? []).map((alias) => [alias, section]),
  ]),
) as Record<string, SectionEntry>;
