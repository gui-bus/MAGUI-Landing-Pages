"use client";

import { useEffect } from "react";

export function ShinobiMotion() {
  useEffect(() => {
    const page = document.querySelector<HTMLElement>(".shinobi");
    if (!page) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const hero = page.querySelector<HTMLElement>(".sn-duel");
    const reveal = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("sn-drawn");
        reveal.unobserve(entry.target);
      }
    }, { threshold: 0.12 });
    page.querySelectorAll(".sn-scrolls, .sn-ink, .sn-pack, .sn-gate").forEach(el => reveal.observe(el));

    function tilt(event: PointerEvent) {
      if (!hero || motion.matches || event.pointerType !== "mouse") return;
      const rect = hero.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      hero.style.setProperty("--drift", x * 26 + "px");
      hero.style.setProperty("--lift", y * 16 + "px");
    }
    function reset() {
      hero?.style.removeProperty("--drift");
      hero?.style.removeProperty("--lift");
    }
    hero?.addEventListener("pointermove", tilt);
    hero?.addEventListener("pointerleave", reset);
    return () => {
      reveal.disconnect();
      hero?.removeEventListener("pointermove", tilt);
      hero?.removeEventListener("pointerleave", reset);
    };
  }, []);
  return null;
}
