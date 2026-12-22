"use client";

import { useEffect } from "react";

export function ArcoMotion() {
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("arc-visible");
        observer.unobserve(entry.target);
      }
    }, {threshold: .1});
    document.querySelectorAll(".arc h2, .arc-rail article, .arc [data-arc-in], .arc-signature, .arc-contours, .arc-guide li, .arc-faq details")
      .forEach(node => observer.observe(node));
    const layers = Array.from(document.querySelectorAll<HTMLElement>(".arc-face, .arc-orbit, .arc-glass > img:first-child"));
    let frame = 0;
    const draw = () => {
      frame = 0;
      for (const layer of layers) {
        const box = layer.parentElement!.getBoundingClientRect();
        if (box.bottom < 0 || box.top > innerHeight) continue;
        const distance = layer.classList.contains("arc-face") ? -.07 : .06;
        layer.style.translate = media.matches ? "none" : `0 ${Math.round(distance * box.top)}px`;
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(draw); };
    window.addEventListener("scroll", schedule, {passive: true});
    media.addEventListener("change", schedule);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      media.removeEventListener("change", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}
