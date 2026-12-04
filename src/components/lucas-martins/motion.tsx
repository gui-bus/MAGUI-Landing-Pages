"use client";

import { useEffect } from "react";
import s from "./page.module.css";

export function LucasMotion() {
  useEffect(() => {
    let disposed = false;
    let cleanup: (() => void) | undefined;
    async function start() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      await document.fonts.ready;
      const page = document.querySelector<HTMLElement>("[data-lucas-page]");
      if (disposed || !page) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();
      cleanup = () => media.revert();
      media.add({ motion: "(prefers-reduced-motion: no-preference)", desktop: "(min-width: 1000px)", compact: "(max-width: 600px)" }, context => {
        if (!context.conditions?.motion) return;
        const q = gsap.utils.selector(page);
        const removers: (() => void)[] = [];
        page.dataset.lucasMotion = "ready";
        // Initial visibility lives in CSS, so SSR cannot flash the finished hero.
        const heroElements = q("[data-hero-reveal]");
        if (scrollY < 80) {
          gsap.timeline({ defaults: { ease: "power3.out" } })
            .fromTo(q(`.${s.heroPhoto}`),
              { autoAlpha: 1, clipPath: "inset(0 100% 0 0)", scale: 1.04 },
              { clipPath: "inset(0 0% 0 0)", scale: 1, duration: 1.1, clearProps: "transform,clipPath" }, 0)
            .fromTo(q(`.${s.heroContent} > .${s.kicker}`),
              { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: .5, clearProps: "transform" }, .25)
            .fromTo(q(`.${s.heroLine} > *`),
              { autoAlpha: 0, yPercent: 110 },
              { autoAlpha: 1, yPercent: 0, duration: .85, stagger: .12, clearProps: "transform" }, .35)
            .fromTo(q(`.${s.heroBottom} > *`),
              { autoAlpha: 0, y: 20 },
              { autoAlpha: 1, y: 0, duration: .6, stagger: .1, clearProps: "transform" }, .7)
            .fromTo(q(`.${s.exploreCircle}`),
              { autoAlpha: 0, y: 12 },
              { autoAlpha: 1, y: 0, duration: .5, clearProps: "transform" }, .9)
            .set(heroElements, { visibility: "visible" });
        } else gsap.set(heroElements, { visibility: "visible" });

        page.querySelectorAll<HTMLElement>("[data-lucas-count]").forEach(number => {
          const finalValue = Number(number.dataset.lucasCount);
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
            scrollTrigger: { trigger: number.closest(`.${s.numberItem}`), start: "top 88%", once: true },
          });
          removers.push(() => { number.textContent = original; });
        });

        // The house is assembled in four scroll chapters, with the copy left readable.
        const section = page.querySelector<HTMLElement>(`.${s.buildJourney}`);
        const steps = Array.from(page.querySelectorAll<HTMLElement>("[data-build-step]"));
        const phases = Array.from(page.querySelectorAll<SVGGElement>("[data-house-phase]"));
        phases.forEach(phase => phase.querySelectorAll<SVGGeometryElement>("path, circle").forEach(path => {
          const length = Math.ceil(path.getTotalLength()) + 2;
          gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
        }));
        if (section) {
          const construction = gsap.timeline({ scrollTrigger: context.conditions.compact ? {
            trigger: q(`.${s.buildDrawing}`)[0], start: "top 75%", once: true,
          } : {
            trigger: q(`.${s.buildLayout}`)[0], start: "top 55%", end: "bottom 75%", scrub: .5,
          } });
          phases.forEach((phase, index) => {
            construction.to(phase.querySelectorAll("path, circle"), { strokeDashoffset: 0, duration: context.conditions?.compact ? .45 : 1, stagger: { amount: .15 }, ease: "power2.inOut" }, context.conditions?.compact ? index * .4 : index);
          });
          construction.fromTo(q(`.${s.buildProgress} > span`), { scaleX: 0 }, { scaleX: 1, transformOrigin: "left", ease: "none", duration: context.conditions.compact ? 1.8 : 4.2 }, 0);
          steps.forEach((step, index) => {
            ScrollTrigger.create({ trigger: step, start: "top 60%", end: "bottom 60%", onToggle: self => {
              step.dataset.current = String(self.isActive);
              if (self.isActive) section.dataset.chapter = String(index);
            } });
          });
        }

        if (context.conditions.desktop) {
          const gallery = page.querySelector(`.${s.livingGallery}`);
          if (gallery) gsap.timeline({ scrollTrigger: { trigger: gallery, start: "top 95%", end: "top 28%", scrub: .7 } })
            .from(q(`.${s.livingInterior}`), { xPercent: 14, rotation: -5, transformOrigin: "center", ease: "none" }, 0)
            .from(q(`.${s.livingPortrait}`), { xPercent: -45, yPercent: 14, rotation: 9, ease: "none" }, 0);
          gsap.to(q(`.${s.backdropWord}`), { xPercent: -18, ease: "none", scrollTrigger: { trigger: q(`.${s.livingSection}`)[0], start: "top bottom", end: "bottom top", scrub: .8 } });
        }
        // Physical line drawing on the principle icons, triggered by the actual section.
        page.querySelectorAll<HTMLElement>(`.${s.principleItem}`).forEach(item => {
          item.querySelectorAll<SVGGeometryElement>("svg path, svg circle, svg rect").forEach(path => {
            const length = path.getTotalLength();
            gsap.fromTo(path, { strokeDasharray: length, strokeDashoffset: length }, { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut", scrollTrigger: { trigger: item, start: "top 80%", once: true } });
          });
        });
        const refresh = () => ScrollTrigger.refresh();
        page.querySelectorAll<HTMLImageElement>("img").forEach(image => {
          if (!image.complete) { image.addEventListener("load", refresh, { once: true }); removers.push(() => image.removeEventListener("load", refresh)); }
        });
        const beforePrint = () => media.revert();
        window.addEventListener("beforeprint", beforePrint);
        ScrollTrigger.refresh();
        return () => {
          removers.forEach(remove => remove()); window.removeEventListener("beforeprint", beforePrint);
          steps.forEach(step => delete step.dataset.current);
          if (section) delete section.dataset.chapter;
          delete page.dataset.lucasMotion;
        };
      }, page);
    }
    start().catch(error => {
      cleanup?.();
      document.querySelectorAll<HTMLElement>("[data-lucas-hero] [data-hero-reveal]").forEach(element => { element.style.visibility = "visible"; });
      console.error("Não foi possível iniciar o motion de Lucas Martins.", error);
    });
    return () => { disposed = true; cleanup?.(); };
  }, []);
  return null;
}
