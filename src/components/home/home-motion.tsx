"use client";

import { useEffect } from "react";

/** Keeps the page server-rendered; animation owns only its marked DOM targets. */
export function HomeMotion() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".home-page");
    if (!root) return;
    let disposed = false;
    let cleanup = () => {};

    async function setup() {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"), import("gsap/ScrollTrigger"),
      ]);
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();
      const context = gsap.context(() => {
        media.add("(prefers-reduced-motion: no-preference)", () => {
          const intro = gsap.timeline({ defaults: { ease: "power3.out", duration: 0.85 } });
          intro.from(".studio-header", { y: -12, opacity: 0, clearProps: "all" })
            .from(".studio-hero-copy > .studio-label", { y: 14, opacity: 0, clearProps: "all" }, 0.12)
            .from(".studio-hero-line", {
              y: 34, opacity: 0, stagger: 0.12, duration: 1,
              clipPath: "inset(0 0 100% 0)", clearProps: "all",
            }, 0.2)
            .from(".studio-hero-intro, .studio-hero-cta", {
              y: 18, opacity: 0, stagger: 0.1, clearProps: "all",
            }, 0.65)
            .from(".studio-hero-carousel", { opacity: 0, duration: 1.2, clearProps: "all" }, 0.15);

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
          gsap.from(".studio-section-divider-line", {
            scaleX: 0, transformOrigin: "center", duration: 1.1, ease: "power3.inOut",
            scrollTrigger: { trigger: ".studio-section-divider", start: "top 90%", once: true },
          });
          media.add("(min-width: 761px)", () => {
            gsap.to(".studio-star", {
              rotation: 90, ease: "none",
              scrollTrigger: { trigger: ".studio-intro", start: "top top", end: "bottom top", scrub: 1 },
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
    return () => { disposed = true; cleanup(); };
  }, []);
  return null;
}

