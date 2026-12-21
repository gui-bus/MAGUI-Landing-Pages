export const auroraWhatsappNumber = "5512981847553";
export const auroraWhatsappMessage = "Olá! Conheci o Aurora em Camburi e gostaria de agendar uma visita.";
export const auroraContact = (message = auroraWhatsappMessage) =>
  `https://wa.me/${auroraWhatsappNumber}?text=${encodeURIComponent(message)}`;

export const auroraNav = [
  { href: "#o-aurora", label: "O projeto" },
  { href: "#residencias", label: "Residências" },
  { href: "#experiencias", label: "Áreas comuns" },
  { href: "#localizacao", label: "Camburi" },
];

export const spaces = [
  { image: "agua", name: "Piscina e solário", text: "Uma faixa de água entre as palmeiras. Ao lado, o deque recebe as primeiras horas de sol." },
  { image: "pausa", name: "Espaço de bem-estar", text: "O piso de madeira se estende até a mata. Abra as portas para praticar ioga ou alongar o corpo ao ar livre." },
  { image: "convivio", name: "Lounge e cozinha", text: "Um pavilhão aberto para o jardim, com cozinha de apoio e uma mesa para reunir os amigos no fim do dia." },
];
