export const flowWhatsappNumber = "5500000000000";
export const flowWhatsappMessage = "Oi, FLOW! Quero orientação para montar ou evoluir meu aquário marinho.";
export const flowLink = (message = flowWhatsappMessage) =>
  `https://wa.me/${flowWhatsappNumber}?text=${encodeURIComponent(message)}`;

export const flowNav = [
  ["Aquários", "#reefs"],
  ["Vida marinha", "#vivos"],
  ["Equipamentos", "#equipamentos"],
  ["A loja", "#loja"],
  ["Como funciona", "#metodo"],
];

export const reefs = [
  { name: "Nano reef", photo: "nano", size: "40 L", text: "Para um canto da casa que você observa de perto. Começamos pela escolha das rochas e planejamos uma rotina de cuidados para um volume menor de água." },
  { name: "Recife misto", photo: "mixed", size: "120 L", text: "Um jardim de corais com espaço para os peixes circularem. Luz e correnteza são ajustadas para criar diferentes zonas no mesmo aquário." },
  { name: "Sob medida", photo: "custom", size: "300 L ou mais", text: "O recife faz parte da arquitetura. Planejamos o formato do vidro, o móvel, a filtragem e o acesso para manutenção junto com o ambiente." },
];
