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
import "@/components/bites/bites.css";

export default function BitesLanding() {
  return (
    <div id="inicio" className={`bt ${display.variable} ${body.variable}`}>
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
