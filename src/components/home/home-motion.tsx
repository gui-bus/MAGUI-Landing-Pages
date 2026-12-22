"use client";

import { useEffect } from "react";

/** Keeps the page server-rendered; animation owns only its marked DOM targets. */
export function HomeMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".home-page");
    if (!root) return;
    // Sample once on entry so moving across the label doesn't drag the fill.
    function setOrigin(event: PointerEvent) {
      if (event.pointerType === "touch" || !(event.target instanceof Element)) return;
      const button = event.target.closest<HTMLElement>(".mg-pill, .mg-controls button");
      if (!button || (event.relatedTarget instanceof Node && button.contains(event.relatedTarget))) return;
      const box = button.getBoundingClientRect();
      const percent = (n: number) => Math.min(100, Math.max(0, n * 100)) + "%";
      button.style.setProperty("--mg-x", percent((event.clientX - box.left) / box.width));
      button.style.setProperty("--mg-y", percent((event.clientY - box.top) / box.height));
    }
    root.addEventListener("pointerover", setOrigin);
    let disposed = false;
    let cleanup = () => {};

    async function setup() {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"), import("gsap/ScrollTrigger"),
      ]);
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();
      const context = gsap.context(() => {
        media.add("(prefers-reduced-motion: no-preference)", () => {
          if (root!.querySelector(".studio-intro")) {
            gsap.to(".mg-strip textPath", {
              attr: { startOffset: -1580 }, duration: 42, ease: "none", repeat: -1,
              scrollTrigger: { trigger: ".mg-strip", start: "top bottom", end: "bottom top", toggleActions: "play pause resume pause" },
            });
            gsap.from(".mg-stage", {
              scale: .9, clipPath: "inset(0 4% round 34px)", ease: "power1.out",
              scrollTrigger: { trigger: ".mg-work", start: "top 90%", end: "top 20%", scrub: .5 },
            });
            gsap.fromTo(".mg-backdrop", { scale: 1.12 }, {
              scale: 1, ease: "none",
              scrollTrigger: { trigger: ".mg-stage", start: "top bottom", end: "bottom 60%", scrub: .6 },
            });
            gsap.fromTo(".mg-desk img", { yPercent: -7 }, {
              yPercent: 7, ease: "none",
              scrollTrigger: { trigger: ".mg-desk", start: "top bottom", end: "bottom top", scrub: .6 },
            });
            gsap.from(".studio-hero-copy > *", {
              y: 22, opacity: 0, stagger: .09, duration: .9, ease: "power3.out", clearProps: "all",
            });
            gsap.utils.toArray<HTMLElement>(".mg-wall > div").forEach((column,index) => {
              gsap.to(column, { yPercent: index ? 13 : -13, ease: "none",
                scrollTrigger: { trigger: ".studio-intro", start: "top top", end: "bottom top", scrub: .6 },
              });
            });
          }
          gsap.from(".mg-signature img", {
            yPercent: 95, ease: "power2.out",
            scrollTrigger: { trigger: ".mg-signature", start: "top bottom", end: "bottom 96%", scrub: .4 },
          });
          root!.querySelectorAll<HTMLElement>("[data-home-reveal]").forEach((target) => {
            gsap.from(target, {
              y: 26, opacity: 0, duration: 0.85, ease: "power3.out", clearProps: "all",
              scrollTrigger: { trigger: target, start: "top 92%", once: true },
            });
          });
          root!.querySelectorAll<HTMLElement>("[data-home-stagger]").forEach((group) => {
            gsap.from(Array.from(group.children), {
              y: 24, opacity: 0, stagger: 0.09, duration: 0.75,
              ease: "power3.out", clearProps: "all",
              scrollTrigger: { trigger: group, start: "top 88%", once: true },
            });
          });
        });
      }, root!);
      // FAQ height, responsive images and fonts can all move later triggers.
      let frame = 0;
      const observer = new ResizeObserver(() => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => ScrollTrigger.refresh());
      });
      observer.observe(root!);
      cleanup = () => {
        observer.disconnect();
        cancelAnimationFrame(frame);
        media.revert();
        context.revert();
      };
    }
    void setup();
    return () => {
      root.removeEventListener("pointerover", setOrigin);
      disposed = true;
      cleanup();
    };
  }, []);
  return null;
}
