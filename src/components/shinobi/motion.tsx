"use client";

import { useEffect } from "react";

export function ShinobiMotion() {
  useEffect(() => {
    const page = document.querySelector<HTMLElement>("[data-shinobi-page]");
    if (!page) return;
    let disposed = false;
    let cleanup = () => {};
    async function start() {
      const [{ gsap }, { ScrollTrigger }, { SplitText }] = await Promise.all([
        import("gsap"), import("gsap/ScrollTrigger"), import("gsap/SplitText"),
      ]);
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger, SplitText);
      const media = gsap.matchMedia();
      const context = gsap.context(() => {
        media.add("(prefers-reduced-motion: no-preference)", () => {
          const clear = "transform,opacity,visibility";
          const splits: ReturnType<typeof SplitText.create>[] = [];
          const title = page!.querySelector<HTMLElement>("h1");
          if (title && window.scrollY < 80) {
            const split = SplitText.create(title, { type: "lines" });
            splits.push(split);
            gsap.timeline({ defaults: { ease: "power2.out", clearProps: clear } })
              .from(split.lines, { y: 24, opacity: 0, duration: 0.95, stagger: 0.1 }, 0.05)
              .from("[data-sn-hero-copy]", { y: 10, opacity: 0, duration: 0.85 }, 0.25)
              .from("[data-sn-hero-actions] > *", { y: 8, opacity: 0, duration: 0.7, stagger: 0.08 }, 0.45)
              .from("[data-sn-metrics] > *", { y: 8, opacity: 0, duration: 0.75, stagger: 0.1 }, 0.65);
          }
          page!.querySelectorAll<HTMLElement>("[data-sn-heading]").forEach((heading) => {
            gsap.from(heading, { y: 16, opacity: 0, duration: 1, ease: "power2.out", clearProps: clear,
              scrollTrigger: { trigger: heading, start: "top 93%", once: true } });
          });
          page!.querySelectorAll<HTMLElement>("[data-sn-reveal]").forEach((element) => {
            gsap.from(element, { y: 10, opacity: 0, duration: 1.05, ease: "power2.out", clearProps: clear,
              scrollTrigger: { trigger: element, start: "top 95%", once: true } });
          });
          const cards = page!.querySelectorAll<HTMLElement>("[data-sn-product]");
          cards.forEach((card, index) => {
            gsap.from(card, { y: 18, opacity: 0, duration: 0.9, delay: (index % 3) * 0.07,
              ease: "power2.out", clearProps: clear,
              scrollTrigger: { trigger: card, start: "top 95%", once: true } });
          });
          media.add("(min-width:1024px) and (prefers-reduced-motion:no-preference)", () => {
            gsap.fromTo("[data-sn-symbol]", { y: -10, rotation: -3 }, { y: 12, rotation: 3, ease: "none",
              scrollTrigger: { trigger: "#inicio", start: "top top", end: "bottom top", scrub: 1.5 } });
          });
          return () => splits.forEach((split) => split.revert());
        });
      }, page!);
      let timer: ReturnType<typeof setTimeout>;
      const observer = new ResizeObserver(() => { clearTimeout(timer); timer = setTimeout(() => ScrollTrigger.refresh(), 150); });
      observer.observe(page!);
      cleanup = () => { observer.disconnect(); clearTimeout(timer); media.revert(); context.revert(); };
      ScrollTrigger.refresh();
    }
    void start().catch(() => cleanup());
    return () => { disposed = true; cleanup(); };
  }, []);
  return <style>{`
    [data-shinobi-page] .animate-hero-text,[data-shinobi-page] .animate-reveal-up,
    [data-shinobi-page] .animate-reveal-down,[data-shinobi-page] .animate-reveal-center { animation:none!important; }
    [data-shinobi-page] [data-sn-product] figure > img,[data-shinobi-page] [data-sn-kit] > img {
      transition:transform 1.6s cubic-bezier(.37,0,.2,1),opacity 1s ease;
    }
    @media(hover:hover) and (pointer:fine) {
      [data-shinobi-page] [data-sn-product]:hover figure > img,
      [data-shinobi-page] [data-sn-kit]:hover > img { transform:scale(1.018); }
    }
    [data-shinobi-page] :is(a,button):focus-visible { outline:2px solid #8cbd3b; outline-offset:5px; }
    @media(prefers-reduced-motion:reduce) {
      [data-shinobi-page] *,[data-shinobi-page] *::before { animation:none!important; transition:none!important; scroll-behavior:auto!important; }
      [data-shinobi-page] [data-sn-product]:hover figure > img,[data-shinobi-page] [data-sn-kit]:hover > img { transform:none; }
    }
  `}</style>;
}
