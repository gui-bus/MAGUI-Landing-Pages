export const arcoImages = {
  alignmentBeforeAfter:
    "/images/arco/antes-x-atual-caso-de-apinhamento-e-uso-de-aparelho.webp",
  whiteningBeforeAfter:
    "/images/arco/antes-x-atual-caso-de-dentes-amarelados-e-clareamento-dental.webp",
  avatarIsabela: "/images/arco/avatar-isabela-lacerda-avaliacao.webp",
  avatarLucas: "/images/arco/avatar-lucas-ribeiro-avaliacao.webp",
  avatarNicole: "/images/arco/avatar-nicole-dias-avaliacao.webp",
  clinicRoom: "/images/arco/consultorio-de-atendimento.webp",
  bracesCare:
    "/images/arco/doutor-mauro-scarpi-realizando-troca-de-borrachinhas-do-aparelho-de-paciente.webp",
  cleaning:
    "/images/arco/doutor-sergio-nakamura-atendendo-paciente-para-limpeza-de-rotina.webp",
  whitening:
    "/images/arco/doutor-sergio-nakamura-efetuando-clareamento-dental.webp",
  planning:
    "/images/arco/doutor-sergio-nakamura-explicando-procedimento-de-clareamento-dental.webp",
  team: "/images/arco/doutores-mauro-scarpi-e-sergio-nakamura.webp",
  facade: "/images/arco/fachada-clinica.webp",
  hero: "/images/arco/sorriso.webp",
  logoBlue: "/images/arco/logo-blue.webp",
  logoWhite: "/images/arco/logo-white.webp",
  reception: "/images/arco/recepcao-clinica.webp",
  cover: "/images/arco/project-cover.webp",
};

export const arcoWhatsappNumber = "5500000000000";

export const arcoWhatsappMessage =
  "Olá, ARCO Odontologia! Gostaria de agendar uma avaliação e conhecer os tratamentos.";

export function whatsapp(message = arcoWhatsappMessage) {
  return `https://wa.me/${arcoWhatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const arcoNav = [
  { label: "Tratamentos", href: "#tratamentos" },
  { label: "Dentistas", href: "#dentistas" },
  { label: "A clínica", href: "#clinica" },
  { label: "Resultados", href: "#resultados" },
  { label: "Dúvidas", href: "#duvidas" },
  { label: "Contato", href: "#contato" },
];

export const directions = whatsapp("Olá, ARCO! Poderiam me enviar o endereço e as orientações para chegar à clínica?");

export const services = [
  ["Ortodontia", "/images/arco/alinhador.webp", "Alinhamento dos dentes e acompanhamento da mordida com aparelhos ou alinhadores."],
  ["Clareamento", "/images/arco/retrato.webp", "Avaliação da cor atual dos dentes e das possibilidades de clareamento supervisionado."],
  ["Prevenção", "/images/arco/escova.webp", "Limpeza profissional e orientações para adaptar a higiene bucal à sua rotina."],
  ["Estética dental", arcoImages.hero, "Planejamento de forma, cor e proporção a partir das características do seu sorriso."],
  ["Implantes", "/images/arco/ceramica.webp", "Avaliação dos espaços deixados por dentes perdidos e das opções para substituí-los."],
  ["Reabilitação oral", "/images/arco/geracoes.webp", "Um plano por etapas para cuidar da mastigação e da estética em conjunto."],
  ["Restaurações", arcoImages.cleaning, "Avaliação de dentes com desgaste ou fratura e escolha do material para recuperar a forma."],
  ["Planejamento digital", arcoImages.planning, "Análise de imagens para discutir as etapas do seu tratamento com o dentista."],
];

export const doctors = [
  {
    name: "Dr. Mauro Scarpi",
    practice: "Acompanhamento ortodôntico",
    bio: "Acompanha a movimentação dos dentes nas consultas de manutenção do aparelho e conversa com o paciente sobre os ajustes entre as visitas.",
  },
  {
    name: "Dr. Sérgio Nakamura",
    practice: "Prevenção e clareamento",
    bio: "Atende nas consultas de limpeza e clareamento dental. Usa imagens para explicar o que observou e discutir as opções de cuidado.",
  },
];
