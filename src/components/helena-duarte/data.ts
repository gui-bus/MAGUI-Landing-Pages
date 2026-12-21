export const helenaWhatsappNumber = "5500000000000";
export const helenaWhatsappMessage = "Olá, Helena! Gostaria de conversar sobre um imóvel que combine com o meu momento de vida.";
export const helenaWhatsappHref = (message = helenaWhatsappMessage) => `https://wa.me/${helenaWhatsappNumber}?text=${encodeURIComponent(message)}`;
export const helenaNav = [
    { href: "#sobre", label: "Sobre Helena" },
    { href: "#regioes", label: "Bairros" },
    { href: "#imoveis", label: "Imóveis" },
    { href: "#processo", label: "Como funciona" },
];
export const properties = [
    { id: "HD-101", name: "Horizonte Botânico", neighborhood: "Jardim Botânico", type: "Apartamento", status: "Pronto para morar", image: "/images/helena-duarte/apartamento.webp", alt: "Sala com mobiliário contemporâneo, madeira e varanda aberta para as árvores", area: 148, bedrooms: 3, parking: 2, price: 1890000, description: "Luz natural que atravessa a sala, varanda generosa e uma planta que aproxima os encontros sem abrir mão da privacidade. Um apartamento para desacelerar, bem perto da vida da cidade.", features: ["Suíte com espaço para closet", "Varanda integrada ao estar", "Lavabo e área de serviço independente", "Duas vagas de garagem"], note: "Agende uma visita para conhecer os ambientes e receber a ficha completa do imóvel." },
    { id: "HD-102", name: "Casa do Jardim", neighborhood: "Santa Felicidade", type: "Casa", status: "Pronto para morar", image: "/images/helena-duarte/casa.webp", alt: "Casa contemporânea com concreto, madeira, jardim tropical e espelho-d’água", area: 286, bedrooms: 4, parking: 3, price: 3250000, description: "Uma casa em que o jardim participa da rotina. Ambientes amplos, materiais naturais e integração entre estar e área externa desenham um refúgio para viver com mais espaço.", features: ["Quatro dormitórios, sendo duas suítes", "Jardim com área de convivência", "Ambiente para escritório", "Três vagas de garagem"], note: "Visitas com horário agendado. Consulte a disponibilidade e as condições de negociação." },
    { id: "HD-103", name: "Alameda Residence", neighborhood: "Cabral", type: "Apartamento", status: "Na planta", image: "/images/helena-duarte/edificio.webp", alt: "Edifício residencial com varandas verdes, fachada clara e jardim arborizado", area: 112, bedrooms: 3, parking: 2, price: 1420000, description: "Arquitetura de escala acolhedora, varandas com verde e espaços pensados para acompanhar novas fases. Uma possibilidade para quem prefere planejar a mudança com tempo.", features: ["Três dormitórios, sendo uma suíte", "Varanda com espaço para plantas", "Áreas de convivência", "Duas vagas de garagem"], note: "Consulte as unidades disponíveis, as condições de pagamento e o cronograma do empreendimento." },
    {
        id: "HD-104", name: "Bosque do Cabral", neighborhood: "Cabral", type: "Apartamento", status: "Pronto para morar",
        image: "/images/lucas-martins/interior-editorial.webp", alt: "Sala de estar com marcenaria em madeira e janela voltada para as árvores",
        area: 96, bedrooms: 2, parking: 2, price: 1180000,
        description: "A janela da sala fica na altura das copas das árvores. A marcenaria integra a área de jantar e deixa a circulação livre até a varanda.",
        features: ["Uma suíte", "Marcenaria sob medida", "Duas vagas cobertas"],
        note: "Agende uma visita para conhecer a planta e a vista da sala.",
    },
    {
        id: "HD-105", name: "Casa do Sol", neighborhood: "Santa Felicidade", type: "Casa", status: "Pronto para morar",
        image: "/images/kroma/residencial.webp", alt: "Vista aérea de casa térrea com jardim e painéis solares no telhado",
        area: 232, bedrooms: 3, parking: 2, price: 2690000,
        description: "Uma casa térrea com jardim ao redor da área social. Os quartos ficam em uma ala reservada e o telhado já conta com painéis solares.",
        features: ["Três quartos no mesmo piso", "Sistema de energia solar", "Jardim privativo"],
        note: "Na visita, conheça o jardim e consulte os dados de geração de energia.",
    },
    {
        id: "HD-106", name: "Jardins do Leste", neighborhood: "Jardim Botânico", type: "Apartamento", status: "Na planta",
        image: "/images/aurora/suite.webp", alt: "Suíte com janela panorâmica, piso de madeira e vista para a vegetação",
        area: 126, bedrooms: 3, parking: 2, price: 1650000,
        description: "A planta reserva a fachada mais iluminada para a sala e a suíte principal. O terceiro quarto pode virar um escritório com vista para o verde.",
        features: ["Suíte com janela panorâmica", "Opções de acabamento", "Duas vagas de garagem"],
        note: "Consulte as plantas disponíveis e o prazo previsto para a entrega.",
    },
] as const;
export const money = (value: number) => new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 }).format(value);
