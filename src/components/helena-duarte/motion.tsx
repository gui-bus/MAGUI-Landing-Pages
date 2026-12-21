"use client";

import { useEffect } from "react";
import s from "./page.module.css";

export function HelenaMotion() {
  useEffect(() => {
    let disposed = false;
    let cleanup: (() => void) | undefined;
    async function start() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      await document.fonts.ready;
      const page = document.querySelector<HTMLElement>("[data-helena-page]");
      if (disposed || !page) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();
      cleanup = () => media.revert();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const removers: (() => void)[] = [];

        page.querySelectorAll<HTMLElement>("[data-helena-count]").forEach(number => {
          const finalValue = Number(number.dataset.helenaCount);
          const original = number.textContent;
          if (number.getBoundingClientRect().bottom < 0) return;
          const counter = { value: 0 };
          number.textContent = "0";
          gsap.to(counter, {
            value: finalValue,
            duration: 1.6,
            ease: "power2.out",
            onUpdate: () => { number.textContent = Math.round(counter.value).toLocaleString("pt-BR"); },
            onComplete: () => { number.textContent = finalValue.toLocaleString("pt-BR"); },
            scrollTrigger: { trigger: number.closest(`.${s.metric}`), start: "top 88%", once: true },
          });
          removers.push(() => { number.textContent = original; });
        });
        const portrait = page.querySelector(`.${s.personalPortrait}`);
        if (portrait) gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: { trigger: portrait, start: "top 88%", once: true },
        })
          .fromTo(portrait.children, { clipPath: "inset(0% 0% 0% 100%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: .9, stagger: .13, clearProps: "clipPath" });

        const steps = page.querySelector(`.${s.processGrid}`);
        if (steps) gsap.from(steps.querySelectorAll(`.${s.processMark}`), {
          clipPath: "inset(0 100% 0 0)", duration: .75, stagger: .14, ease: "power2.out",
          scrollTrigger: { trigger: steps, start: "top 88%", once: true },
        });

        const signature = page.querySelector(`.${s.signature}`);
        if (signature?.lastElementChild) gsap.fromTo(signature.lastElementChild,
          { clipPath: "polygon(0 0, 0 0, -12% 100%, 0 100%)" },
          {
            clipPath: "polygon(0 0, 112% 0, 100% 100%, 0 100%)",
            duration: 1.35,
            ease: "power2.inOut",
            scrollTrigger: { trigger: signature, start: "top 90%", once: true },
          }
        );

        const refresh = () => ScrollTrigger.refresh();
        page.querySelectorAll<HTMLImageElement>("img").forEach(image => {
          if (!image.complete) { image.addEventListener("load", refresh, { once: true }); removers.push(() => image.removeEventListener("load", refresh)); }
        });
        const beforePrint = () => media.revert();
        window.addEventListener("beforeprint", beforePrint);
        ScrollTrigger.refresh();
        return () => { removers.forEach(remove => remove()); window.removeEventListener("beforeprint", beforePrint); };
      }, page);
    }
    start().catch(error => { cleanup?.(); console.error("Não foi possível iniciar o motion de Helena Duarte.", error); });
    return () => { disposed = true; cleanup?.(); };
  }, []);
  return null;
}
