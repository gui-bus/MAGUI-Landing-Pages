import { display, body } from "@/components/bites/fonts";
import { Header } from "@/components/bites/header";
import { Hero, Ribbon } from "@/components/bites/hero-section";
import { Flavors } from "@/components/bites/showcase";
import { Studio } from "@/components/bites/studio";
import { Promotions } from "@/components/bites/promotions";
import { Calculator } from "@/components/bites/product-section";
import { Kitchen, Party, Guide, Questions } from "@/components/bites/experience-section";
import { Footer } from "@/components/bites/footer";
import { Divider } from "@/components/bites/divider";
import { createFaqJsonLd } from "@/lib/seo";
import "@/components/bites/bites.css";

const bitesFaq = [
  {
    question: "Posso pedir para agora?",
    answer: "Sim! Confira na Mavelli se a Bites está recebendo pedidos e veja a previsão de preparo.",
  },
  {
    question: "Como encomendo para uma festa?",
    answer: "Calcule a quantidade aqui na página e abra a Mavelli. Confira os prazos e a disponibilidade para a data da festa antes de fechar o pedido.",
  },
  {
    question: "Quanto custa o cento?",
    answer: "Os preços atualizados e as opções de sabores estão no cardápio da Bites na Mavelli.",
  },
  {
    question: "A Bites entrega no meu bairro?",
    answer: "Informe seu endereço na Mavelli para consultar a área de entrega, o prazo e a taxa.",
  },
];

export default function BitesLanding() {
  return (
    <div id="inicio" className={`bt ${display.variable} ${body.variable}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(createFaqJsonLd(bitesFaq)) }}
      />
      <Header />
      <Hero />
      <Ribbon />
      <Flavors />
      <Divider from="milk" to="ink" />
      <Studio />
      <Divider from="ink" to="orange" />
      <Kitchen />
      <Divider from="orange" to="ink" />
      <Promotions />
      <Divider from="ink" to="milk" />
      <Party />
      <Calculator />
      <Guide />
      <Divider from="milk" to="ink" />
      <Questions />
      <Footer />
    </div>
  );
}
