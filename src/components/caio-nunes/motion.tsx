"use client";

import { useEffect } from "react";
import s from "./page.module.css";

export function CaioMotion() {
  useEffect(() => {
    let disposed = false;
    let cleanup: (() => void) | undefined;
    async function start() {
      const page = document.querySelector<HTMLElement>("[data-caio-page]");
      if (!page) return;
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      await document.fonts.ready;
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();
      cleanup = () => media.revert();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const numbers = page.querySelector(`.${s.numbers}`);
        const counters = numbers?.querySelectorAll<HTMLElement>("[data-count]");
        if (numbers && counters?.length) {
          gsap.fromTo(counters, { textContent: 0 }, {
            textContent: (_: number, element: HTMLElement) => Number(element.dataset.count),
            snap: { textContent: 1 },
            duration: 1.6, stagger: .1, ease: "power1.out",
            scrollTrigger: { trigger: numbers, start: "top 94%", once: true },
          });
        }
        const gallery = page.querySelector(`.${s.grid}`);
        if (gallery) gsap.from(gallery.querySelectorAll(`.${s.photos} img`), {
          scale: 1.12, duration: 1.2, ease: "power3.out", clearProps: "transform",
          scrollTrigger: { trigger: gallery, start: "top 90%", once: true },
        });
        const contact = page.querySelector(`.${s.contactPhoto}`);
        if (contact) gsap.fromTo(contact, {
          clipPath: "inset(0 55% 0 0 round 16px 100px 100px 16px)",
        }, {
          clipPath: "inset(0 0% 0 0 round 16px 16px 100px 16px)", duration: .95,
          clearProps: "clipPath", ease: "power3.out",
          scrollTrigger: { trigger: contact, start: "top 90%", once: true },
        });
        const skyline = page.querySelector(`.${s.sunset} img`);
        if (skyline) gsap.fromTo(skyline, {
          yPercent: 10, clipPath: "inset(100% 0 0 0)",
        }, {
          yPercent: 0, clipPath: "inset(0% 0 0 0)", ease: "power2.out", duration: 1.1,
          clearProps: "transform,clipPath",
          scrollTrigger: { trigger: skyline, start: "top 92%", once: true },
        });
        const scene = page.querySelector(`.${s.scene}`);
        if (scene) gsap.from(scene.querySelector("img"), {
          scale: 1.13, ease: "none",
          scrollTrigger: { trigger: scene, start: "top bottom", end: "bottom 40%", scrub: true },
        });
        const steps = page.querySelector(`.${s.steps}`);
        if (steps) gsap.from(steps.querySelectorAll("li > span"), {
          y: 12, opacity: 0, duration: .55, stagger: .12, ease: "power2.out", clearProps: "opacity,transform",
          scrollTrigger: { trigger: steps, start: "top 88%", once: true },
        });
        const observer = new ResizeObserver(() => ScrollTrigger.refresh(true));
        observer.observe(page);
        return () => {
          observer.disconnect();
          counters?.forEach(element => { element.textContent = element.dataset.count ?? ""; });
        };
      }, page);
    }
    void start();
    return () => { disposed = true; cleanup?.(); };
  }, []);
  return null;
}
