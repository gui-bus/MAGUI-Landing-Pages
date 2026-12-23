import { describe, expect, it } from "vitest";
import { realProjects } from "./real-projects";
import { inputError, portfolioHref, questionLimit, whatsappUrl } from "./zoe-input";
import { answerQuestion, matchTopic } from "./zoe-knowledge";

describe("Zoe input boundaries", () => {
  it.each(["<script></script>", "<b>Nome</b>", "a\u202eb", "\ud800", "a".repeat(questionLimit + 1)])(
    "rejects invalid input before classification and history storage", text => {
      expect(inputError(text, questionLimit)).toBeTruthy();
      expect(matchTopic(text)).toBeUndefined();
      const turn = answerQuestion(text, answerQuestion("Hospedagem"));
      expect(turn.text).toBe("");
      expect(turn.context).toBeUndefined();
      expect(turn.topic).toBeUndefined();
    },
  );

  it("keeps user text in one parameter on the fixed WhatsApp destination", () => {
    const text = "João & Ana 😊\nData: 12/05 — aaaa.com.br/?x=1&y=2#contato";
    expect(inputError(text, questionLimit)).toBeUndefined();
    const url = new URL(whatsappUrl(text));
    expect(url.origin + url.pathname).toBe("https://wa.me/5512981847553");
    expect([...url.searchParams]).toEqual([["text", text]]);
    expect(url.hash).toBe("");
  });

  it("only allows local project routes and known external portfolio links", () => {
    for (const href of ["//example.org", "https://example.org/", "/projetos/../outro", "data:text/plain,test"]) {
      expect(portfolioHref(href)).toBe("/projetos");
    }
    expect(portfolioHref("/projetos/arco-odontologia")).toBe("/projetos/arco-odontologia");
    for (const { href } of realProjects) expect(portfolioHref(href)).toBe(href);
  });
});
