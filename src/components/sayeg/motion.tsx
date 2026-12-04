"use client";

import { useEffect } from "react";

export function SayegMotion() {
  useEffect(() => {
    let disposed = false;
    let cleanup: (() => void) | undefined;

    async function start() {
      const [{ gsap }, { ScrollTrigger }, { SplitText }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("gsap/SplitText"),
      ]);
      await document.fonts.ready;

      const page = document.querySelector<HTMLElement>("[data-sayeg-page]");
      if (disposed || !page) return;

      gsap.registerPlugin(ScrollTrigger, SplitText);
      const media = gsap.matchMedia();
      cleanup = () => {
        try {
          media.revert();
        } catch {
          // Ignore stale ScrollTrigger cleanup during Fast Refresh / HMR.
        }
      };

      media.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          desktop: "(min-width: 1000px)",
          pointer: "(hover: hover) and (pointer: fine)",
        },
        (context) => {
          if (!context.conditions?.motion) return;

          const desktop = Boolean(context.conditions.desktop);
          const finePointer = Boolean(context.conditions.pointer);
          const q = gsap.utils.selector(page);
          const removers: (() => void)[] = [];
          const splits: ReturnType<typeof SplitText.create>[] = [];

          page.dataset.sayegMotion = "ready";

          // Subtle editorial reading progress hairline along the top edge.
          const progressBar = q("[data-sayeg-progress]");
          if (progressBar.length) {
            gsap.fromTo(
              progressBar,
              { scaleX: 0 },
              {
                scaleX: 1,
                ease: "none",
                transformOrigin: "left center",
                scrollTrigger: {
                  trigger: page,
                  start: "top top",
                  end: "bottom bottom",
                  scrub: 0.25,
                },
              },
            );
          }

          // Hero choreography (Premium archetype: controlled, unhurried, 0% overshoot).
          const heroTitle = page.querySelector<HTMLElement>("[data-sayeg-hero-title]");
          if (heroTitle) {
            splits.push(
              SplitText.create(heroTitle, {
                type: "lines,words",
                mask: "lines",
                autoSplit: true,
                onSplit: (split) =>
                  gsap.from(split.words, {
                    yPercent: 112,
                    opacity: 0,
                    duration: 1.05,
                    stagger: 0.055,
                    ease: "power4.out",
                    delay: 0.16,
                    clearProps: "transform,opacity",
                  }),
              }),
            );
          }

          if (window.scrollY < 80) {
            const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
            heroTl
              .from(
                q("[data-sayeg-header-item]"),
                {
                  y: -14,
                  autoAlpha: 0,
                  duration: 0.65,
                  stagger: 0.08,
                  clearProps: "transform,opacity,visibility",
                },
                0.05,
              )
              .from(
                q("[data-sayeg-hero-eyebrow]"),
                {
                  y: 12,
                  autoAlpha: 0,
                  duration: 0.6,
                  clearProps: "transform,opacity,visibility",
                },
                0.12,
              )
              .from(
                q("[data-sayeg-hero-copy] > *"),
                {
                  y: 22,
                  autoAlpha: 0,
                  duration: 0.8,
                  stagger: 0.12,
                  clearProps: "transform,opacity,visibility",
                },
                0.38,
              );

            const heroMedia = page.querySelectorAll<HTMLElement>("[data-sayeg-hero-media]");
            heroMedia.forEach((frame, index) => {
              const photoWrap = frame.querySelector<HTMLElement>("[data-sayeg-photo-box]");
              const img = frame.querySelector<HTMLImageElement>("img");
              const caption = frame.querySelector<HTMLElement>("[data-sayeg-hero-caption]");
              const startAt = 0.28 + index * 0.16;

              if (photoWrap) {
                heroTl.fromTo(
                  photoWrap,
                  { clipPath: "inset(0% 0% 100% 0%)" },
                  {
                    clipPath: "inset(0% 0% 0% 0%)",
                    duration: 1.15,
                    ease: "power3.inOut",
                    clearProps: "clipPath",
                  },
                  startAt,
                );
              }
              if (img) {
                heroTl.fromTo(
                  img,
                  { scale: 1.14 },
                  {
                    scale: 1,
                    duration: 1.55,
                    ease: "power2.out",
                    clearProps: "transform",
                  },
                  startAt,
                );
              }
              if (caption) {
                heroTl.from(
                  caption,
                  {
                    y: 12,
                    autoAlpha: 0,
                    duration: 0.65,
                    clearProps: "transform,opacity,visibility",
                  },
                  startAt + 0.55,
                );
              }
            });
          }

          // Ambient scrubbed horizontal drift on editorial backdrop words.
          page.querySelectorAll<HTMLElement>("[data-sayeg-backdrop]").forEach((word) => {
            const direction = word.dataset.sayegBackdrop === "left" ? 1 : -1;
            const section = word.closest("section") ?? word;
            gsap.fromTo(
              word,
              { xPercent: direction * -6 },
              {
                xPercent: direction * 10,
                ease: "none",
                scrollTrigger: {
                  trigger: section,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.9,
                },
              },
            );
          });

          // Masked SplitText reveals for section headings.
          page.querySelectorAll<HTMLElement>("[data-sayeg-heading]").forEach((heading) => {
            splits.push(
              SplitText.create(heading, {
                type: "lines",
                mask: "lines",
                autoSplit: true,
                onSplit: (split) =>
                  gsap.from(split.lines, {
                    yPercent: 108,
                    opacity: 0,
                    duration: 0.95,
                    stagger: 0.11,
                    ease: "power4.out",
                    clearProps: "transform,opacity",
                    scrollTrigger: {
                      trigger: heading,
                      start: "top 88%",
                      once: true,
                    },
                  }),
              }),
            );
          });

          // Editorial fade-up for eyebrows, paragraphs, and CTAs.
          page.querySelectorAll<HTMLElement>("[data-sayeg-fade]").forEach((el) => {
            gsap.from(el, {
              y: 24,
              autoAlpha: 0,
              duration: 0.8,
              ease: "power3.out",
              clearProps: "transform,opacity,visibility",
              scrollTrigger: {
                trigger: el,
                start: "top 89%",
                once: true,
              },
            });
          });

          // Staggered copy groups.
          page.querySelectorAll<HTMLElement>("[data-sayeg-stagger]").forEach((group) => {
            gsap.from(group.children, {
              y: 22,
              autoAlpha: 0,
              duration: 0.78,
              stagger: 0.1,
              ease: "power3.out",
              clearProps: "transform,opacity,visibility",
              scrollTrigger: {
                trigger: group,
                start: "top 88%",
                once: true,
              },
            });
          });

          // About portrait: curtain clip-path + image settle + floating quote follow-through.
          const aboutPortrait = page.querySelector<HTMLElement>("[data-sayeg-about-portrait]");
          if (aboutPortrait) {
            const box = aboutPortrait.querySelector<HTMLElement>("[data-sayeg-photo-box]");
            const img = aboutPortrait.querySelector<HTMLImageElement>("img");
            const caption = aboutPortrait.querySelector<HTMLElement>("figcaption");
            const verticalTag = aboutPortrait.querySelector<HTMLElement>("[data-sayeg-vertical-tag]");

            const tl = gsap.timeline({
              defaults: { ease: "power3.out" },
              scrollTrigger: { trigger: aboutPortrait, start: "top 84%", once: true },
            });

            if (verticalTag) {
              tl.from(
                verticalTag,
                { y: 18, autoAlpha: 0, duration: 0.65, clearProps: "transform,opacity,visibility" },
                0,
              );
            }
            if (box) {
              tl.fromTo(
                box,
                { clipPath: "inset(0% 0% 0% 100%)" },
                { clipPath: "inset(0% 0% 0% 0%)", duration: 1.05, ease: "power3.inOut", clearProps: "clipPath" },
                0.08,
              );
            }
            if (img) {
              tl.fromTo(
                img,
                { scale: 1.12 },
                { scale: 1, duration: 1.4, ease: "power2.out", clearProps: "transform" },
                0.08,
              );
            }
            if (caption) {
              tl.from(
                caption,
                { y: 18, autoAlpha: 0, duration: 0.7, clearProps: "transform,opacity,visibility" },
                0.55,
              );
            }
          }

          // Services cards: directional photo reveal + overlapping card body follow-through.
          page.querySelectorAll<HTMLElement>("[data-sayeg-service-card]").forEach((card, index) => {
            const frame = card.querySelector<HTMLElement>("[data-sayeg-photo-frame]");
            const img = frame?.querySelector<HTMLImageElement>("img");
            const body = card.querySelector<HTMLElement>("[data-sayeg-service-body]");
            const delay = desktop ? index * 0.1 : 0;

            const tl = gsap.timeline({
              defaults: { ease: "power3.out" },
              scrollTrigger: { trigger: card, start: "top 86%", once: true },
            });

            if (frame) {
              tl.fromTo(
                frame,
                { clipPath: "inset(100% 0% 0% 0%)" },
                {
                  clipPath: "inset(0% 0% 0% 0%)",
                  duration: 0.95,
                  delay,
                  ease: "power3.inOut",
                  clearProps: "clipPath",
                },
                0,
              );
            }
            if (img) {
              tl.fromTo(
                img,
                { scale: 1.12 },
                { scale: 1, duration: 1.35, delay, ease: "power2.out", clearProps: "transform" },
                0,
              );
            }
            if (body) {
              tl.from(
                body,
                { y: 20, autoAlpha: 0, duration: 0.72, clearProps: "transform,opacity,visibility" },
                delay + 0.32,
              );
            }
          });

          // Method 2x2 grid: crisp staggered entrance + subtle parallax on background numerals.
          const methodGrid = page.querySelector<HTMLElement>("[data-sayeg-method-grid]");
          if (methodGrid) {
            const cards = Array.from(methodGrid.querySelectorAll<HTMLElement>("[data-sayeg-method-card]"));
            if (cards.length) {
              gsap.from(cards, {
                y: 28,
                autoAlpha: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: "power3.out",
                clearProps: "transform,opacity,visibility",
                scrollTrigger: { trigger: methodGrid, start: "top 84%", once: true },
              });
            }

            cards.forEach((card) => {
              const numeral = card.querySelector<HTMLElement>("[data-sayeg-method-numeral]");
              if (numeral) {
                gsap.fromTo(
                  numeral,
                  { yPercent: -8 },
                  {
                    yPercent: 10,
                    ease: "none",
                    scrollTrigger: {
                      trigger: card,
                      start: "top bottom",
                      end: "bottom top",
                      scrub: 0.8,
                    },
                  },
                );
              }
            });
          }

          // Studio editorial frames: clip-path reveal + subtle scroll parallax + caption follow-through.
          page.querySelectorAll<HTMLElement>("[data-sayeg-studio-frame]").forEach((frame) => {
            const box = frame.querySelector<HTMLElement>("[data-sayeg-photo-box]");
            const img = frame.querySelector<HTMLImageElement>("img");
            const caption = frame.querySelector<HTMLElement>("[data-sayeg-studio-caption]");

            const tl = gsap.timeline({
              defaults: { ease: "power3.out" },
              scrollTrigger: { trigger: frame, start: "top 85%", once: true },
            });

            if (box) {
              tl.fromTo(
                box,
                { clipPath: "inset(0% 0% 100% 0%)" },
                { clipPath: "inset(0% 0% 0% 0%)", duration: 1.05, ease: "power3.inOut", clearProps: "clipPath" },
                0,
              );
            }
            if (img) {
              tl.fromTo(
                img,
                { scale: 1.12 },
                { scale: 1, duration: 1.4, ease: "power2.out", clearProps: "transform" },
                0,
              );
            }
            if (caption) {
              tl.from(
                caption,
                { y: 14, autoAlpha: 0, duration: 0.65, clearProps: "transform,opacity,visibility" },
                0.48,
              );
            }
          });

          // Fine-pointer subtle photo drift on service photography (inspired by Helena Duarte).
          if (finePointer) {
            page.querySelectorAll<HTMLElement>("[data-sayeg-photo-frame]").forEach((frame) => {
              const image = frame.querySelector<HTMLImageElement>("img");
              if (!image) return;
              const xTo = gsap.quickTo(image, "x", { duration: 0.6, ease: "power3.out" });
              const yTo = gsap.quickTo(image, "y", { duration: 0.6, ease: "power3.out" });
              let bounds: DOMRect | undefined;

              const enter = () => {
                bounds = frame.getBoundingClientRect();
              };
              const move = (event: PointerEvent) => {
                if (!bounds) return;
                xTo(gsap.utils.clamp(-8, 8, (event.clientX - bounds.left - bounds.width / 2) * 0.03));
                yTo(gsap.utils.clamp(-6, 6, (event.clientY - bounds.top - bounds.height / 2) * 0.03));
              };
              const leave = () => {
                bounds = undefined;
                xTo(0);
                yTo(0);
              };

              frame.addEventListener("pointerenter", enter);
              frame.addEventListener("pointermove", move);
              frame.addEventListener("pointerleave", leave);
              removers.push(() => {
                frame.removeEventListener("pointerenter", enter);
                frame.removeEventListener("pointermove", move);
                frame.removeEventListener("pointerleave", leave);
              });
            });
          }

          // Footer gentle entrance.
          const footer = page.querySelector<HTMLElement>("[data-sayeg-footer]");
          if (footer) {
            gsap.from(footer.children, {
              y: 22,
              autoAlpha: 0,
              duration: 0.75,
              stagger: 0.1,
              ease: "power3.out",
              clearProps: "transform,opacity,visibility",
              scrollTrigger: { trigger: footer, start: "top 92%", once: true },
            });
          }

          const refresh = () => ScrollTrigger.refresh();
          page.querySelectorAll<HTMLImageElement>("img").forEach((image) => {
            if (!image.complete) {
              image.addEventListener("load", refresh, { once: true });
              removers.push(() => image.removeEventListener("load", refresh));
            }
          });

          const beforePrint = () => media.revert();
          window.addEventListener("beforeprint", beforePrint);
          ScrollTrigger.refresh();

          return () => {
            removers.forEach((remove) => remove());
            splits.forEach((split) => split.revert());
            window.removeEventListener("beforeprint", beforePrint);
            delete page.dataset.sayegMotion;
          };
        },
        page,
      );
    }

    start().catch((error) => {
      cleanup?.();
      console.error("Não foi possível iniciar o motion de Beatriz Sayeg.", error);
    });

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, []);

  return (
    <div
      data-sayeg-progress
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left scale-x-0 bg-[#8d594d]"
    />
  );
}
