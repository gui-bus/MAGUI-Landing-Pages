"use client";

import { useEffect } from "react";

export function VittaMotion() {
  useEffect(() => {
    let disposed = false;
    let revert: (() => void) | undefined;

    async function start() {
      const [{ gsap }, { ScrollTrigger }, { SplitText }] = await Promise.all([
        import("gsap"), import("gsap/ScrollTrigger"), import("gsap/SplitText"),
      ]);
      await document.fonts.ready;
      const page = document.querySelector<HTMLElement>("[data-vitta-page]");
      if (disposed || !page) return;

      gsap.registerPlugin(ScrollTrigger, SplitText);
      const media = gsap.matchMedia();
      revert = () => media.revert();

      media.add({
        motion: "(prefers-reduced-motion: no-preference)",
        desktop: "(min-width: 1000px)",
        pointer: "(hover: hover) and (pointer: fine)",
      }, context => {
        if (!context.conditions?.motion) return;
        const q = gsap.utils.selector(page);
        const cleanProps = "transform,opacity,visibility";
        const splits: ReturnType<typeof SplitText.create>[] = [];
        const removers: (() => void)[] = [];
        page.dataset.vvMotion = "ready";

        // A single restrained motion vocabulary: masked type, settling photos,
        // short supporting reveals and scroll-linked botanical details.
        const revealHeading = (heading: HTMLElement, hero = false) => {
          const label = heading.innerText.replace(/\s+/g, " ").trim();
          splits.push(SplitText.create(heading, {
            type: "lines", mask: "lines", autoSplit: true,
            onSplit: split => {
              heading.setAttribute("aria-label", label);
              return gsap.from(split.lines, {
                yPercent: 105, opacity: 0, duration: hero ? 0.9 : 0.75,
                stagger: 0.09, ease: "power4.out",
                clearProps: "transform,opacity",
                ...(hero ? { delay: 0.1 } : {
                  scrollTrigger: { trigger: heading, start: "top 90%", once: true },
                }),
              });
            },
          }));
        };

        if (window.scrollY < 80) {
          const title = q("[data-vv-title]")[0];
          if (title) revealHeading(title, true);
          gsap.timeline({ defaults: { ease: "power3.out", duration: 0.7 } })
            .from(q(".vv-logo, .vv-desktop-nav, .vv-header-book"), { y: -10, autoAlpha: 0, stagger: 0.06, clearProps: cleanProps }, 0)
            .from(q("[data-vv-intro]"), { y: 14, autoAlpha: 0, stagger: 0.12, clearProps: cleanProps }, 0.22)
            .from(q("[data-vv-visual]"), { y: 22, autoAlpha: 0, duration: 0.85, clearProps: cleanProps }, 0.2)
            .from(q(".vv-portrait img"), { scale: 1.13, duration: 1.2, clearProps: "transform" }, 0.2)
            .from(q(".vv-hero-seal"), { y: 14, autoAlpha: 0, clearProps: cleanProps }, 0.65)
            .from(q("[data-vv-brand]"), { y: 22, autoAlpha: 0, clearProps: cleanProps }, 0.45);
        }

        q("[data-vv-heading]").forEach((heading: HTMLElement) => revealHeading(heading));

        // Photo reveals are attached to their own frames, so late-loading
        // images and viewport changes keep their geometry intact.
        q(".vv-team-photo, .vv-clinic-photo, .vv-products-photo").forEach((frame: HTMLElement) => {
          const photo = frame.querySelector("img");
          const tl = gsap.timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: { trigger: frame, start: "top 88%", once: true },
          });
          tl.fromTo(frame, { clipPath: "inset(0% 0% 12% 0%)", autoAlpha: 0 }, {
            clipPath: "inset(0% 0% 0% 0%)", autoAlpha: 1,
            duration: 0.85, clearProps: "clipPath,opacity,visibility",
          }, 0);
          if (photo) tl.from(photo, { scale: 1.07, duration: 1.1, clearProps: "transform" }, 0);
          const caption = frame.querySelector("figcaption");
          if (caption) tl.from(caption, { y: 12, autoAlpha: 0, duration: 0.55, clearProps: cleanProps }, 0.4);
        });

        if (context.conditions?.desktop) {
          [".vv-orbit-one", ".vv-orbit-two"].forEach((selector, index) => {
            gsap.to(q(selector), {
              rotation: index ? 10 : -8, ease: "none",
              scrollTrigger: { trigger: q(".vv-hero")[0], start: "top top", end: "bottom top", scrub: 1 },
            });
          });
          gsap.from(q(".vv-about-aside"), {
            y: 35, ease: "none",
            scrollTrigger: { trigger: q(".vv-about-collage")[0], start: "top bottom", end: "bottom center", scrub: 0.8 },
          });
          const clinicPhoto = q(".vv-clinic-panorama img")[0];
          if (clinicPhoto) gsap.fromTo(clinicPhoto, { scale: 1.05 }, {
            scale: 1, ease: "none",
            scrollTrigger: { trigger: q(".vv-clinic-panorama")[0], start: "top bottom", end: "center center", scrub: 0.8 },
          });
        }

        [".vv-principle-grid", ".vv-clinic-details"].forEach(selector => {
          const group = q(selector)[0];
          if (!group) return;
          gsap.from(group.children, {
            y: 18, autoAlpha: 0, duration: 0.6, stagger: 0.08,
            ease: "power3.out", clearProps: cleanProps,
            scrollTrigger: { trigger: group, start: "top 90%", once: true },
          });
        });

        const methodPath = q(".vv-method-path")[0];
        if (methodPath) {
          gsap.fromTo(q("[data-vv-method-progress]"), { scaleX: 0 }, {
            scaleX: 1, ease: "none",
            scrollTrigger: { trigger: methodPath, start: "top 75%", end: "bottom 60%", scrub: 0.5 },
          });
          q("[data-vv-step]").forEach((step: HTMLElement) => {
            ScrollTrigger.create({ trigger: step, start: "top 70%", end: "bottom 30%", toggleClass: "vv-step-current" });
          });
        }

        gsap.fromTo(q("[data-vv-progress]"), { scaleX: 0 }, {
          scaleX: 1, ease: "none",
          scrollTrigger: { trigger: page, start: "top top", end: "bottom bottom", scrub: 0.25 },
        });

        if (context.conditions?.pointer) {
          q(".vv-button, .vv-book-circle").forEach((button: HTMLElement) => {
            const xTo = gsap.quickTo(button, "x", { duration: 0.4, ease: "power3.out" });
            const yTo = gsap.quickTo(button, "y", { duration: 0.4, ease: "power3.out" });
            let bounds: DOMRect | undefined;
            const enter = () => { bounds = button.getBoundingClientRect(); };
            const move = (event: PointerEvent) => {
              if (!bounds) return;
              xTo(gsap.utils.clamp(-5, 5, (event.clientX - bounds.left - bounds.width / 2) * 0.06));
              yTo(gsap.utils.clamp(-4, 4, (event.clientY - bounds.top - bounds.height / 2) * 0.09));
            };
            const leave = () => { bounds = undefined; xTo(0); yTo(0); };
            button.addEventListener("pointerenter", enter);
            button.addEventListener("pointermove", move);
            button.addEventListener("pointerleave", leave);
            removers.push(() => {
              button.removeEventListener("pointerenter", enter);
              button.removeEventListener("pointermove", move);
              button.removeEventListener("pointerleave", leave);
            });
          });
        }

        const refresh = () => ScrollTrigger.refresh();
        window.addEventListener("vitta:layout-change", refresh);
        const images = [...page.querySelectorAll("img")];
        images.forEach(image => image.addEventListener("load", refresh));
        const details = [...page.querySelectorAll("details")];
        details.forEach(detail => detail.addEventListener("toggle", refresh));
        ScrollTrigger.refresh();

        return () => {
          removers.forEach(remove => remove());
          window.removeEventListener("vitta:layout-change", refresh);
          images.forEach(image => image.removeEventListener("load", refresh));
          details.forEach(detail => detail.removeEventListener("toggle", refresh));
          splits.forEach(split => split.revert());
          delete page.dataset.vvMotion;
        };
      }, page);
    }

    start().catch(error => {
      revert?.();
      console.error("VITTA: falha ao iniciar animações", error);
    });
    return () => { disposed = true; revert?.(); };
  }, []);
  return <div className="vv-reading-progress" data-vv-progress aria-hidden="true" />;
}
