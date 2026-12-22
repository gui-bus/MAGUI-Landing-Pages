export const powervetImages = {
  logoDark: "/images/powervet/logo-dark.webp",
  logoLight: "/images/powervet/logo-light.webp",
  iconLight: "/images/powervet/icon-light.webp",
  team: "/images/powervet/equipe-powervet.webp",
  consultation: "/images/powervet/care.webp",
  forest: "/images/powervet/forest.webp",
};

export const powervetWhatsappNumber = "5500000000000";
export const powervetWhatsappMessage =
  "Olá, POWERVET. Gostaria de falar com a equipe sobre atendimento para meu animal.";

export function contact(message = powervetWhatsappMessage) {
  return `https://wa.me/${powervetWhatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const powervetNav = [
  { label: "Espécies", href: "#especialidades" },
  { label: "Serviços", href: "#servicos" },
  { label: "A clínica", href: "#estrutura" },
  { label: "Equipe", href: "#equipe" },
  { label: "Dúvidas", href: "#duvidas" },
];

export const groups = [
  {
    name: "Aves", image: "aves", examples: "Araras, papagaios, calopsitas e periquitos",
    focus: "A consulta considera o canto, as penas, a alimentação e a forma como a ave interage com o ambiente.",
    prompt: "Como é a rotina da sua ave fora do viveiro?",
  },
  {
    name: "Répteis", image: "repteis", examples: "Iguanas, geckos, serpentes e outros lagartos",
    focus: "A equipe avalia o histórico de alimentação e troca de pele junto com as condições de luz e temperatura do terrário.",
    prompt: "Como são a iluminação e o aquecimento do terrário?",
  },
  {
    name: "Quelônios", image: "tartarugas", examples: "Jabutis, cágados e tartarugas",
    focus: "A avaliação inclui o casco, a locomoção e as características das áreas secas ou aquáticas que o animal utiliza.",
    prompt: "Onde seu animal costuma descansar e tomar sol?",
  },
  {
    name: "Pequenos mamíferos", image: "pequenos-mamiferos", examples: "Coelhos, porquinhos-da-índia, chinchilas, furões e saguis",
    focus: "Observamos a dentição, o peso e as mudanças no comportamento. Para primatas, confirme com a equipe a documentação necessária.",
    prompt: "O que seu animal come e como costuma brincar?",
  },
  {
    name: "Anfíbios", image: "anfibios", examples: "Rãs, sapos, pererecas e salamandras",
    focus: "A equipe conhece a rotina do animal e avalia a pele, a atividade e as condições de umidade e água do recinto.",
    prompt: "Como você organiza o ambiente e a rotina de limpeza?",
  },
];

export const portraits = [
  { name: "Arara-canindé", scientific: "Ara ararauna", image: "arara", group: 0 },
  { name: "Iguana-verde", scientific: "Iguana iguana", image: "iguana", group: 1 },
  { name: "Sagui-de-tufo-branco", scientific: "Callithrix jacchus", image: "mico", group: 3 },
];

export const rooms = [
  { name: "Recepção", image: "recepcao", text: "O primeiro encontro com a equipe, para conferir o histórico e organizar a chegada do seu animal." },
  { name: "Consultório", image: "consultorio", text: "Um espaço reservado para conversar sobre a rotina e examinar o animal com calma." },
  { name: "Centro cirúrgico", image: "sala-de-cirurgia", text: "Sala dedicada aos procedimentos cirúrgicos e ao monitoramento durante a cirurgia." },
  { name: "Recuperação", image: "sala-de-recuperacao-e-observacao", text: "Ambientes com controle de temperatura, umidade e iluminação para acompanhar a recuperação." },
  { name: "Fachada", image: "fachada-clinica", text: "Reconheça a entrada da clínica antes da visita. Peça a localização à equipe ao confirmar o horário." },
];
