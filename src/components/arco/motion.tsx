"use client";

import { useEffect } from "react";

export function ArcoMotion() {
  useEffect(() => {
    const page = document.querySelector<HTMLElement>("[data-arco-page]");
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
          const clear = "opacity,visibility,transform";
          const splits: ReturnType<typeof SplitText.create>[] = [];
          const intro = gsap.timeline({ defaults: { duration: 0.85, ease: "power2.out", clearProps: clear } });
          const title = page!.querySelector<HTMLElement>("h1");
          if (title && window.scrollY < 80) {
            const split = SplitText.create(title, { type: "lines" });
            splits.push(split);
            intro.from(split.lines, { y: 20, opacity: 0, stagger: 0.075 }, 0.05)
              .from("[data-arco-hero-copy]", { y: 10, opacity: 0 }, 0.25)
              .from("[data-arco-hero-note]", { y: 12, opacity: 0 }, 0.45);
          }
          page!.querySelectorAll<HTMLElement>("[data-arco-heading]").forEach((heading) => {
            gsap.from(heading, { y: 14, opacity: 0, duration: 0.95, ease: "power2.out", clearProps: clear,
              scrollTrigger: { trigger: heading, start: "top 93%", once: true } });
          });
          page!.querySelectorAll<HTMLElement>("[data-arco-photo]").forEach((photo) => {
            // Reveal the frame, keeping image proportions and hover independent.
            gsap.from(photo, { opacity: 0, y: 8, duration: 1.15, ease: "power2.out", clearProps: clear,
              scrollTrigger: { trigger: photo, start: "top 96%", once: true } });
          });
          page!.querySelectorAll<HTMLElement>("[data-arco-group]").forEach((group) => {
            Array.from(group.children).forEach((item, index) => {
              gsap.from(item, { opacity: 0, y: 8, duration: 0.9, delay: (index % 3) * 0.07,
                ease: "power2.out", clearProps: clear,
                scrollTrigger: { trigger: item, start: "top 94%", once: true } });
            });
          });
          return () => splits.forEach((split) => split.revert());
        });
      }, page!);
      let timer: ReturnType<typeof setTimeout>;
      const resize = new ResizeObserver(() => {
        clearTimeout(timer); timer = setTimeout(() => ScrollTrigger.refresh(), 150);
      });
      resize.observe(page!);
      cleanup = () => { resize.disconnect(); clearTimeout(timer); media.revert(); context.revert(); };
      ScrollTrigger.refresh();
    }
    void start().catch(() => cleanup());
    return () => { disposed = true; cleanup(); };
  }, []);
  return null;
}
