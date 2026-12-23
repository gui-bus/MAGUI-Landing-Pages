"use client";

import { useEffect } from "react";

const importantSections = [
  "inicio",
  "destaques",
  "projetos",
  "solucoes",
  "contato",
] as const;

export function HomeScrollSpy() {
  useEffect(() => {
    const elements = importantSections
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    let lastHash = window.location.hash;

    const updateHash = () => {
      const scrollY = window.scrollY;
      const nearBottom =
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 120;

      let activeId: string = elements[0].id;

      if (nearBottom) {
        activeId = "contato";
      } else {
        const pivot = scrollY + window.innerHeight * 0.35;
        for (const el of elements) {
          if (el.offsetTop <= pivot) {
            activeId = el.id;
          }
        }
      }

      const nextHash = activeId === "inicio" ? "" : `#${activeId}`;
      if (nextHash !== lastHash) {
        lastHash = nextHash;
        const nextUrl = `${window.location.pathname}${window.location.search}${nextHash}`;
        window.history.replaceState(null, "", nextUrl);
      }
    };

    window.addEventListener("scroll", updateHash, { passive: true });
    window.addEventListener("resize", updateHash, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateHash);
      window.removeEventListener("resize", updateHash);
    };
  }, []);

  return null;
}
