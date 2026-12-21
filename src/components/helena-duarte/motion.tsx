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

        const hero = page.querySelector(`.${s.hero}`);
        const cover = hero?.querySelector(`.${s.heroPhoto}`);
        if (hero && cover) gsap.to(cover, {
          yPercent: 14,
          ease: "none",
          scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
        });

        const portrait = page.querySelector(`.${s.personalPortrait}`);
        if (portrait && portrait.getBoundingClientRect().top >= window.innerHeight) {
          // A single mask crosses the gaps only after the center portrait opens.
          gsap.timeline({
            scrollTrigger: { trigger: portrait, start: "top 80%", once: true },
          })
            .fromTo(portrait,
              { clipPath: "inset(0% 50% 0% 50%)" },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 1.15,
                ease: "power2.inOut",
                clearProps: "clipPath",
              },
            )
            .fromTo(portrait.querySelectorAll("img"),
              { scale: 1.07 },
              { scale: 1, duration: 1.45, ease: "power2.out", clearProps: "transform" },
              0,
            );
        }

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
        const listings = page.querySelector(`.${s.propertyGrid}`);
        if (listings?.childElementCount) gsap.from(listings.querySelectorAll("img"), {
          scale: 1.09, duration: 1.1, stagger: .12, ease: "power3.out", clearProps: "transform",
          scrollTrigger: { trigger: listings, start: "top 88%", once: true },
        });

        const steps = page.querySelector(`.${s.processGrid}`);
        steps?.querySelectorAll("article").forEach((step, index) => {
          const delay = index * .1;
          gsap.timeline({
            defaults: { ease: "power2.out", clearProps: "transform,opacity" },
            scrollTrigger: { trigger: step, start: "top 88%", once: true },
          })
            .from(step.querySelector(`.${s.processLine}`), { scaleX: 0, duration: .65 }, delay)
            .from(step.querySelector(`.${s.processMark}`), { opacity: 0, x: -12, duration: .45 }, delay + .08);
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
