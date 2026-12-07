"use client";

import { useEffect } from "react";

export function PowervetMotion() {
  useEffect(() => {
    const page = document.querySelector<HTMLElement>("[data-powervet-page]");
    if (!page) return;
    let disposed = false;
    let cleanup = () => {};

    async function start() {
      const [{ gsap }, { ScrollTrigger }, { SplitText }] = await Promise.all([
        import("gsap"), import("gsap/ScrollTrigger"), import("gsap/SplitText"),
      ]);
      const heroImage = page!.querySelector<HTMLImageElement>("[data-pv-hero-image]");
      // Reveal the actual photograph once decoded rather than an empty frame.
      if (heroImage) await heroImage.decode().catch(() => {});
      if (disposed) return;
      gsap.registerPlugin(ScrollTrigger, SplitText);
      const media = gsap.matchMedia();
      const context = gsap.context(() => {
        media.add("(prefers-reduced-motion: no-preference)", () => {
          const desktop = window.matchMedia("(min-width: 1024px)").matches;
          const splits: ReturnType<typeof SplitText.create>[] = [];
          const clear = "transform,opacity,visibility";
          page!.querySelectorAll<HTMLElement>("[data-pv-heading]").forEach((heading) => {
            const hero = heading.tagName === "H1";
            let revealed = hero;
            let animation: ReturnType<typeof gsap.from> | undefined;
            splits.push(SplitText.create(heading, {
              type: "lines", mask: "lines", autoSplit: true,
              onSplit: (split) => {
                // Keep long words and font overhangs visible horizontally.
                gsap.set(split.masks, { overflowX: "visible", overflowY: "clip" });
                animation = gsap.from(split.lines, {
                  y: hero ? 18 : 12, opacity: 0, duration: 1.15, stagger: 0.08,
                  ease: "power2.out", clearProps: clear, paused: !hero,
                  delay: hero ? 0.5 : 0,
                });
                if (!hero && revealed) animation.progress(1);
                return animation;
              },
            }));
            if (!hero) ScrollTrigger.create({
              trigger: heading, start: "top 94%", once: true,
              onEnter: () => { revealed = true; animation?.play(); },
            });
          });
          // Reveal the photograph first, then bring in the hero copy.
          // Only the covering panels transform; the photograph stays untouched.
          const shutters = page!.querySelector<HTMLElement>("[data-pv-hero-shutters]");
          if (shutters && window.scrollY < 80) {
            const panels = Array.from(shutters.children);
            const hero = gsap.timeline({ defaults: { ease: "power2.inOut" } });
            const title = page!.querySelector<HTMLElement>("[data-pv-hero] h1");
            let titleLines: Element[] = title ? [title] : [];
            if (title) {
              const split = SplitText.create(title, { type: "lines", autoSplit: false });
              splits.push(split);
              titleLines = split.lines;
            }
            const copy = page!.querySelectorAll("[data-pv-hero] .powervet-rise:not(h1)");
            gsap.set(copy, { autoAlpha: 0, y: 14 });
            gsap.set(titleLines, { autoAlpha: 0, y: 28, rotationX: 8, transformOrigin: "center bottom" });
            gsap.set(panels, { transformOrigin: (index: number) => index % 2 ? "center bottom" : "center top" });
            hero.set(shutters, { opacity: 1 })
              .fromTo(panels, { scaleY: 1 }, {
                scaleY: 0, duration: 1.45,
                stagger: { amount: 0.28, from: "center" },
              }, 0.1)
              .set(shutters, { opacity: 0, clearProps: "opacity" })
              .addLabel("copy", "-=0.1")
              .to(titleLines, {
                autoAlpha: 1, y: 0, rotationX: 0, duration: 0.75, stagger: 0.065,
                ease: "power3.out", clearProps: "transform,transformOrigin,opacity,visibility",
              }, "copy")
              .to(copy, {
                autoAlpha: 1, y: 0, duration: 0.65, stagger: 0.075,
                ease: "power3.out", clearProps: clear,
              }, "copy+=0.04")
              .from("[data-pv-hero-details] > *", {
                autoAlpha: 0, y: 10, duration: 0.65, stagger: 0.06,
                ease: "power2.out", clearProps: clear,
              }, "copy+=0.22");
          }

          page!.querySelectorAll<HTMLElement>("[data-pv-fade]").forEach((element) => {
            if (element.closest("[data-pv-hero]")) return;
            gsap.from(element, {
              y: 8, opacity: 0, duration: 1, ease: "power2.out", clearProps: clear,
              scrollTrigger: { trigger: element, start: "top 95%", once: true },
            });
          });
          page!.querySelectorAll<HTMLElement>("[data-pv-photo]").forEach((frame) => {
            const editorial = frame.tagName === "FIGURE";
            // Animate the frame only. CSS exclusively owns the photo hover so
            // entering/leaving during a reveal never resets an image transform.
            gsap.from(frame, {
              opacity: 0, y: editorial ? 10 : 6,
              duration: editorial ? 1.25 : 1.05, ease: "power2.out", clearProps: clear,
              scrollTrigger: { trigger: frame, start: "top 96%", once: true },
            });
          });
          page!.querySelectorAll<HTMLElement>("[data-pv-stagger]").forEach((group) => {
            Array.from(group.children).forEach((element, index) => {
              gsap.from(element, {
                y: 6, opacity: 0, duration: 1, delay: desktop ? (index % 4) * 0.07 : 0,
                ease: "power2.out", clearProps: clear,
                scrollTrigger: { trigger: element, start: "top 95%", once: true },
              });
            });
          });
          media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
            page!.querySelectorAll<HTMLElement>("[data-pv-backdrop]").forEach((word) => {
              gsap.fromTo(word, { xPercent: 4 }, {
                xPercent: -6, ease: "none",
                scrollTrigger: { trigger: word.closest("section"), start: "top bottom", end: "bottom top", scrub: 1.2 },
              });
            });
          });
          return () => splits.forEach((split) => split.revert());
        });
      }, page!);
      let refreshTimer: ReturnType<typeof setTimeout>;
      const observer = new ResizeObserver(() => {
        clearTimeout(refreshTimer);
        refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 150);
      });
      observer.observe(page!);
      cleanup = () => {
        observer.disconnect(); clearTimeout(refreshTimer);
        media.revert(); context.revert();
      };
      ScrollTrigger.refresh();
    }
    void start().catch(() => cleanup());
    return () => { disposed = true; cleanup(); };
  }, []);
  return null;
}
