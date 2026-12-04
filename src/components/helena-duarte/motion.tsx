"use client";

import { useEffect } from "react";
import s from "./page.module.css";

export function HelenaMotion() {
  useEffect(() => {
    let disposed = false;
    let introPlayed = false;
    let cleanup: (() => void) | undefined;
    async function start() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      await document.fonts.ready;
      const page = document.querySelector<HTMLElement>("[data-helena-page]");
      if (disposed || !page) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();
      cleanup = () => media.revert();
      media.add({ motion: "(prefers-reduced-motion: no-preference)", desktop: "(min-width: 1000px)", pointer: "(hover: hover) and (pointer: fine)" }, context => {
        if (!context.conditions?.motion) return;
        const q = gsap.utils.selector(page);
        const removers: (() => void)[] = [];

        const shutters = q(`.${s.heroShutters}`);
        const canPlayIntro = !introPlayed && scrollY < 80 && shutters[0] && getComputedStyle(shutters[0]).visibility !== "hidden";
        introPlayed = true;
        page.dataset.helenaMotion = "ready";
        // One foreground shutter layer reveals the photograph and all hero copy together.
        if (canPlayIntro) gsap.timeline({ defaults: { ease: "power3.inOut" } })
          .fromTo(q(`.${s.heroShutters} > span`), { scaleY: 1 }, { scaleY: 0, duration: 1.25, stagger: { amount: .28, from: "center" } }, 0)
          .from(q(`.${s.heroImage}`), { scale: 1.1, duration: 1.7, ease: "power2.out" }, 0);
        else gsap.set(q(`.${s.heroShutters} > span`), { scaleY: 0 });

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
          .fromTo(portrait.querySelector("div"), { clipPath: "inset(0% 0% 0% 100%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: .9, clearProps: "clipPath" })
          .from(portrait.querySelectorAll("figcaption span"), { y: 10, autoAlpha: 0, duration: .45, stagger: .08, clearProps: "transform,opacity,visibility" }, .55);

        // A still photographic frame opens from its center; no tilt, parallax or pin.
        const panorama = page.querySelector(`.${s.storyPanorama}`);
        if (panorama) gsap.timeline({
          defaults: { ease: "power3.inOut" },
          scrollTrigger: { trigger: panorama, start: "top 85%", once: true },
        })
          .fromTo(panorama, { clipPath: "inset(48% 0% 48% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.05, clearProps: "clipPath" })
          .from(panorama.querySelector("figcaption"), { y: 14, autoAlpha: 0, duration: .55, ease: "power2.out", clearProps: "transform,opacity,visibility" }, .55);

        const milestones = page.querySelector(`.${s.storyMilestones}`);
        if (milestones) gsap.from(milestones.children, {
          x: context.conditions.desktop ? 24 : 0,
          y: context.conditions.desktop ? 0 : 14,
          autoAlpha: 0, duration: .6, stagger: { amount: .27 }, ease: "power3.out",
          clearProps: "transform,opacity,visibility",
          scrollTrigger: { trigger: milestones, start: "top 92%", once: true },
        });

        // Pointer movement belongs to the photograph, never the clickable target.
        if (context.conditions.pointer) page.querySelectorAll<HTMLElement>(`.${s.propertyImageButton}`).forEach(frame => {
          const image = frame.querySelector("img");
          if (!image) return;
          const x = gsap.quickTo(image, "x", { duration: .6, ease: "power3.out" });
          const y = gsap.quickTo(image, "y", { duration: .6, ease: "power3.out" });
          let bounds: DOMRect | undefined;
          const enter = () => { bounds = frame.getBoundingClientRect(); };
          const move = (event: PointerEvent) => {
            if (!bounds) return;
            x(gsap.utils.clamp(-10, 10, (event.clientX - bounds.left - bounds.width / 2) * .035));
            y(gsap.utils.clamp(-8, 8, (event.clientY - bounds.top - bounds.height / 2) * .035));
          };
          const leave = () => { bounds = undefined; x(0); y(0); };
          frame.addEventListener("pointerenter", enter); frame.addEventListener("pointermove", move); frame.addEventListener("pointerleave", leave);
          removers.push(() => { frame.removeEventListener("pointerenter", enter); frame.removeEventListener("pointermove", move); frame.removeEventListener("pointerleave", leave); });
        });
        const refresh = () => ScrollTrigger.refresh();
        page.querySelectorAll<HTMLImageElement>("img").forEach(image => {
          if (!image.complete) { image.addEventListener("load", refresh, { once: true }); removers.push(() => image.removeEventListener("load", refresh)); }
        });
        const beforePrint = () => media.revert();
        window.addEventListener("beforeprint", beforePrint);
        ScrollTrigger.refresh();
        return () => { removers.forEach(remove => remove()); window.removeEventListener("beforeprint", beforePrint); delete page.dataset.helenaMotion; };
      }, page);
    }
    start().catch(error => { cleanup?.(); console.error("Não foi possível iniciar o motion de Helena Duarte.", error); });
    return () => { disposed = true; cleanup?.(); };
  }, []);
  return null;
}
