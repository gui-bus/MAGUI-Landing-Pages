import { describe, expect, it } from "vitest";
import { topics } from "./zoe-data";
import { answerQuestion, matchTopic } from "./zoe-knowledge";

describe("Zoe", () => {
  it.each([
    "Quero saber sobre hospedagem, tenho um dominio chamado aaaa.com.br e quero saber se posso usar ele",
    "Tenho um domínio, consigo aproveitar no site novo?",
    "já comprei minha-loja.com.br, dá pra usar?",
    "posso usar meu dominio atual?",
    "Tenho https://arco.com.br e quero usar na nova hospedagem",
  ])("recognizes an existing domain in %s", text => {
    const project = { title: "ARCO", description: "Odontologia", href: "/projetos/arco-odontologia" };
    const answer = answerQuestion(text, undefined, [project]);
    expect(answer.topic).toBe("hosting");
    expect(answer.reply).toContain("manter o mesmo endereço");
    expect(answerQuestion("E quanto custa?", answer).reply).toContain("provedor");
  });

  it("distinguishes domain ownership from unrelated requests and hosting costs", () => {
    expect(answerQuestion("Tenho um domínio, me passa uma receita de bolo").topic).toBeUndefined();
    expect(answerQuestion("Não tenho um domínio ainda").reply).toContain("começar do zero");
    expect(answerQuestion("Tenho um domínio, quanto custa a hospedagem?").reply).toContain("provedor");
  });

  it("distinguishes the cost of support from the site budget", () => {
    const support = answerQuestion("Vocês oferecem suporte?");
    expect(answerQuestion("Quanto custa?", support).reply).toContain("plano de suporte");
    const price = answerQuestion("Quanto custa o site?", support);
    expect(answerQuestion("Qual o valor da entrada?", price).reply).toContain("R$ 600");
  });

  it("uses the published portfolio rather than inventing project details", () => {
    const project = { title: "POWERVET", description: "Clínica veterinária", href: "/projetos/powervet" };
    const turn = answerQuestion("Quero ver o projeto Powervet", undefined, [project]);
    expect(turn.project).toEqual(project);
    expect(turn.reply).toBe(project.description);
  });

  it("keeps the schedule for institutional sites separate", () => {
    expect(answerQuestion("Qual o prazo para um site institucional?").reply).toContain("10 a 20 dias úteis");
  });

  it("keeps the hosting question through short answers and switches subjects", () => {
    const first = answerQuestion("Quero saber sobre hospedagem");
    const second = answerQuestion("Não tenho ainda, não entendo nada disso.", first);
    expect(second.reply).toContain("começar do zero");
    expect(second.context).toBe(first.text);
    const cost = answerQuestion("E quanto custa?", second);
    expect(cost.reply).toContain("provedor");
    expect(cost.context).toBe(first.text);
    expect(answerQuestion("E quanto custa o site?", cost).reply).toContain("R$ 1.500");
    expect(answerQuestion("Já tenho sim", first).reply).toContain("manter o mesmo endereço");
  });

  it.each([
    ["Vocês fazem SEO?", "seo"], ["Tem suporte depois de publicar?", "support"],
    ["Como é a manutenção?", "support"], ["Qual o instagram da MAGUI?", "social"],
    ["Fazem integração com CRM?", "integrations"], ["Que materiais preciso enviar?", "materials"],
    ["Tenho uma clínica", "booking"], ["O domínio já está incluso?", "hosting"],
    ["Posso ter um blog?", "blog"], ["Site para imobiliária", "property"],
    ["Quero vender meus produtos", "catalog"], ["Quanto custa hospedar?", "hosting"],
    ["O que é a MAGUI.studio?", "services"], ["Vocês fazem sites para dentistas?", "industries"],
  ])("recognizes %s", (question, expected) => {
    expect(matchTopic(question)).toBe(expected);
  });
  for (const [id, topic] of Object.entries(topics)) {
    it(`recognizes the examples for ${id}`, () => {
      for (const example of topic.examples) expect(matchTopic(example), example).toBe(id);
    });
  }

  it.each([
    "Qual o preço de uma loja virtual?",
    "Gostaria de saber os valores",
    "Quanto é um site?",
    "Dá pra parcelar?",
    "Quanto fica uma LP?",
    "Qual o valor da entrada?",
  ])("explains pricing and installments for %s", question => {
    const { reply } = answerQuestion(question);
    expect(reply).toContain("a partir de R$ 1.500");
    expect(reply).toContain("até 3 vezes");
    expect(reply).toContain("40% de entrada");
    expect(reply).toContain("até 2 parcelas");
  });

  it.each(["E o prazo?", "Quantos dias úteis?", "Quanto tempo leva para criar uma LP?"])(
    "limits the estimate to landing pages for %s", question => {
      expect(answerQuestion(question).reply).toMatch(/landing page.*7 a 10 dias úteis/);
    },
  );

  it("answers both commercial questions together", () => {
    const { reply } = answerQuestion("Quanto custa uma landing page e quanto tempo demora?");
    expect(reply).toContain("R$ 1.500");
    expect(reply).toContain("7 a 10 dias úteis");
  });

  it.each(["Quanto custa uma pizza?", "Como faço bolo?", "Qual a capital da França?", "???"])(
    "offers a handoff for %s", question => {
      expect(answerQuestion(question).reply).toContain("reformular");
    },
  );
});
