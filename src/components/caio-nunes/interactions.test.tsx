import React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { CaioPlanSection } from "./plan-section";
import { CaioPropertiesSection } from "./properties-section";
import { CaioContactSection } from "./contact-section";
import { CaioFaqSection } from "./faq-section";

vi.mock("next/image", () => ({ default: ({ fill, sizes, ...props }: Record<string, unknown>) => { void fill; void sizes; return React.createElement("img", props); } }));
vi.mock("next/link", () => ({ default: ({ children, ...props }: Record<string, unknown>) => React.createElement("a", props, children as React.ReactNode) }));

afterEach(cleanup);

describe("Caio Nunes — primeiro imóvel", () => {
  it("alterna as dúvidas por teclado e mantém a resposta vinculada ao assunto", async () => {
    render(<CaioFaqSection />);
    const first = screen.getByRole("tab", { name: /Primeiros passos/ });
    first.focus();
    fireEvent.keyDown(first, { key: "ArrowRight" });
    const entry = screen.getByRole("tab", { name: /Entrada/ });
    expect(entry).toHaveFocus();
    expect(entry).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel")).toHaveAttribute("aria-labelledby", entry.id);
    expect(await screen.findByRole("heading", { name: "Preciso ter toda a entrada agora?" })).toBeInTheDocument();
    fireEvent.keyDown(entry, { key: "End" });
    expect(await screen.findByRole("heading", { name: "Todo imóvel entra no Minha Casa, Minha Vida?" })).toBeInTheDocument();
  });

  it("exige uma resposta por etapa e leva as escolhas para a conversa", async () => {
    render(<CaioPlanSection />);
    expect(screen.getByRole("button", { name: "Continuar" })).toBeDisabled();
    fireEvent.click(screen.getByRole("radio", { name: "Quero sair do aluguel" }));
    fireEvent.click(screen.getByRole("button", { name: "Continuar" }));
    fireEvent.click(await screen.findByRole("radio", { name: "Minha Casa, Minha Vida" }));
    fireEvent.click(screen.getByRole("button", { name: "Continuar" }));
    fireEvent.click(await screen.findByRole("radio", { name: "Santo André" }));
    fireEvent.click(screen.getByRole("button", { name: "Ver meu ponto de partida" }));
    const link = await screen.findByRole("link", { name: "Levar meu plano para o Caio" });
    const message = new URL(link.getAttribute("href")!).searchParams.get("text");
    expect(message).toContain("Quero sair do aluguel");
    expect(message).toContain("Minha Casa, Minha Vida");
    expect(message).toContain("Santo André");
    fireEvent.click(screen.getByRole("button", { name: "Refazer minhas respostas" }));
    expect(await screen.findByRole("button", { name: "Continuar" })).toBeDisabled();
  });

  it("filtra por região e mantém o contato vinculado ao imóvel escolhido", async () => {
    render(<CaioPropertiesSection />);
    fireEvent.click(screen.getByRole("button", { name: "São Paulo" }));
    expect(screen.queryByRole("heading", { name: "Viva Campestre" })).not.toBeInTheDocument();
    expect(screen.getAllByRole("article")).toHaveLength(2);
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "raizes" } });
    expect(screen.getByText("1 opção para conhecer")).toBeInTheDocument();
    HTMLDialogElement.prototype.showModal = function () { this.setAttribute("open", ""); };
    fireEvent.click(screen.getByRole("button", { name: "Conhecer melhor" }));
    expect(screen.getByRole("dialog", { name: "Apê Raízes" })).toBeInTheDocument();
    const link = await screen.findByRole("link", { name: "Conversar sobre este apê" });
    expect(new URL(link.getAttribute("href")!).searchParams.get("text")).toContain("Apê Raízes (CN-101)");
  });

  it("combina os filtros, limpa a busca vazia e ordena pelo menor preço", () => {
    render(<CaioPropertiesSection />);
    fireEvent.click(screen.getByRole("button", { name: "2" }));
    fireEvent.change(screen.getByLabelText("Preço máximo"), { target: { value: "R$ 239.000" } });
    expect(screen.getAllByRole("article")).toHaveLength(1);
    expect(screen.getByRole("heading", { name: "Viva Campestre" })).toBeInTheDocument();
    fireEvent.change(screen.getByRole("searchbox"), { target: { value: "saude" } });
    expect(screen.getByText("Nenhum apê com esses filtros")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Limpar filtros" }));
    fireEvent.click(screen.getByLabelText("Ordenar imóveis por Destaques"));
    fireEvent.click(screen.getByRole("button", { name: "Menor preço" }));
    const cards = screen.getAllByRole("article");
    expect(cards).toHaveLength(6);
    expect(cards[0]).toHaveTextContent("Ipê Azul");
  });

  it("mantém os favoritos ao reabrir o catálogo", () => {
    const first = render(<CaioPropertiesSection />);
    fireEvent.click(screen.getByRole("button", { name: "Favoritar Copa Verde" }));
    first.unmount();
    render(<CaioPropertiesSection />);
    fireEvent.click(screen.getByRole("button", { name: "Favoritos (1)" }));
    expect(screen.getByRole("article")).toHaveTextContent("Copa Verde");
    fireEvent.click(screen.getByRole("button", { name: "Favoritar Copa Verde" }));
    expect(screen.getByText("Você ainda não tem favoritos")).toBeInTheDocument();
  });

  it("valida o nome e atualiza a mensagem com a intenção selecionada", async () => {
    render(<CaioContactSection />);
    fireEvent.click(screen.getByRole("button", { name: "Preparar minha mensagem" }));
    expect(screen.getByRole("alert")).toHaveTextContent("Me conte seu nome");
    fireEvent.change(screen.getByRole("textbox", { name: "Como você gosta de ser chamado?" }), { target: { value: "Joana" } });
    fireEvent.click(screen.getByRole("radio", { name: "Quero entender o financiamento" }));
    fireEvent.click(screen.getByRole("button", { name: "Preparar minha mensagem" }));
    const link = await screen.findByRole("link", { name: "Continuar no WhatsApp" });
    const message = new URL(link.getAttribute("href")!).searchParams.get("text");
    expect(message).toContain("Joana");
    expect(message).toContain("Quero entender o financiamento");
    fireEvent.change(screen.getByRole("textbox", { name: "Como você gosta de ser chamado?" }), { target: { value: "Pedro" } });
    await waitFor(() => expect(screen.queryByRole("link", { name: "Continuar no WhatsApp" })).not.toBeInTheDocument());
  });
});
