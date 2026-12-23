import { realProjects } from "./real-projects";

export const questionLimit = 350;
export const historyLimit = 40;

// This is a plain-text chat. Keep rendering user content as React text nodes.
export function inputError(value: string, limit: number) {
  if (value.length > limit) return "Sua mensagem ficou longa. Pode dividir em duas partes?";
  if (/[\p{Cs}\p{Cc}\u202a-\u202e\u2066-\u2069]/u.test(value.replace(/[\n\r\t]/g, ""))) {
    return "Encontrei caracteres inválidos. Pode digitar de novo?";
  }
  if (/<\s*[!/?a-z][^>]*>/i.test(value) || /\b(?:javascript\s*:|vbscript\s*:|data\s*:\s*[a-z]+\/)/i.test(value)) {
    return "Escreva em texto simples, sem código ou marcações. 😊";
  }
}

export function whatsappUrl(text: string) {
  const url = new URL("https://wa.me/5512981847553");
  url.searchParams.set("text", text);
  return url.href;
}

export function portfolioHref(href?: string) {
  if (href && /^\/projetos\/[a-z0-9-]+$/.test(href)) return href;
  if (href?.startsWith("https://") && realProjects.some(project => project.href === href)) return href;
  return "/projetos";
}
