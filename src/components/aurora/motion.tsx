"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function AuroraMotion({ children, className }: { children: ReactNode; className: string }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let disposed = false;
    let cleanup: (() => void) | undefined;
    async function animate() {
      const [{ gsap }, { ScrollTrigger }, { SplitText }] = await Promise.all([
        import("gsap"), import("gsap/ScrollTrigger"), import("gsap/SplitText"),
      ]);
      await document.fonts.ready;
      if (disposed || !root.current) return;
      const page = root.current;
      gsap.registerPlugin(ScrollTrigger, SplitText);
      const media = gsap.matchMedia();
      media.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(page.querySelector(".aurora-location-image"), {
          clipPath: "inset(10% 12% 10% 0% round 0 35% 0 0)",
        }, {
          clipPath: "inset(0% 0% 0% 0% round 0 22% 0 0)", ease: "none",
          scrollTrigger: { trigger: ".aurora-location", start: "top 90%", end: "top 25%", scrub: .6 },
        });
      }, page);
      media.add("(prefers-reduced-motion: no-preference)", context => {
        const desktop = window.matchMedia("(min-width: 1000px)").matches;
        const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        const select = gsap.utils.selector(page);
        const removers: (() => void)[] = [];
        const splits: ReturnType<typeof SplitText.create>[] = [];
        const enter = { duration: .85, ease: "power3.out" };
        const reveal = (targets: gsap.TweenTarget, trigger: Element | string, vars: gsap.TweenVars = {}) => gsap.from(targets, {
          y: 35, opacity: 0, stagger: .12, ...enter, ...vars,
          scrollTrigger: { trigger, start: "top 91%", once: true },
        });

        gsap.fromTo(select(".aurora-reading-progress"), { scaleX: 0 }, {
          scaleX: 1, ease: "none", transformOrigin: "left center",
          scrollTrigger: { trigger: page, start: "top top", end: "bottom bottom", scrub: .25 },
        });
        const heroTitle = page.querySelector<HTMLElement>("#aurora-title");
        if (heroTitle) splits.push(SplitText.create(heroTitle, {
          type: "lines,words", mask: "lines", autoSplit: true, linesClass: "aurora-title-line",
          onSplit: split => gsap.from(split.words, { yPercent: 110, rotation: 3, opacity: 0, duration: 1.1, stagger: .065, ease: "power4.out", delay: .15 }),
        }));
        gsap.timeline({ defaults: enter })
          .from(select(".aurora-hero-photo"), { scale: 1.17, duration: 2, ease: "power2.out" }, 0)
          .from(select(".aurora-header > a, .aurora-desktop-nav, .aurora-menu-toggle"), { y: -22, opacity: 0, stagger: .09, clearProps: "transform,opacity" }, .2)
          .from(select(".aurora-hero-content > p, .aurora-hero-content > div"), { y: 25, opacity: 0, stagger: .14 }, .55);
        gsap.to(select(".aurora-hero-photo"), { yPercent: desktop ? 17 : 8, ease: "none", scrollTrigger: { trigger: ".aurora-hero", start: "top top", end: "bottom top", scrub: .8 } });
        gsap.to(select(".aurora-hero-content"), { y: desktop && window.innerHeight >= 700 ? -110 : -20, ease: "none", scrollTrigger: { trigger: ".aurora-hero", start: "15% top", end: "bottom top", scrub: .6 } });
        reveal(select(".aurora-facts > p, .aurora-facts > a"), ".aurora-facts");

        // Text masks are rebuilt when fonts or responsive line breaks change.
        page.querySelectorAll<HTMLElement>("section h2").forEach(heading => splits.push(SplitText.create(heading, {
          type: "lines", mask: "lines", autoSplit: true, linesClass: "aurora-title-line",
          onSplit: split => gsap.from(split.lines, { yPercent: 110, rotation: 1.5, stagger: .13, duration: 1, ease: "power4.out", scrollTrigger: { trigger: heading, start: "top 91%", once: true } }),
        })));
        reveal(select(".aurora-concept-copy > p, .aurora-concept-copy > .aurora-small-note"), ".aurora-concept-copy", { x: desktop ? 55 : 0, y: desktop ? 0 : 28, stagger: .15 });
        const sun = page.querySelector<SVGPathElement>(".aurora-sun path");
        if (sun) {
          const length = sun.getTotalLength();
          gsap.fromTo(sun, { strokeDasharray: length, strokeDashoffset: length }, { strokeDashoffset: 0, duration: 1.8, ease: "power2.inOut", scrollTrigger: { trigger: sun, start: "top 88%", once: true } });
        }
        gsap.fromTo(select(".aurora-concept-image .aurora-image-frame"), { scale: desktop ? .86 : .94 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".aurora-concept-image", start: "top 95%", end: "top 25%", scrub: .8 } });
        gsap.fromTo(select(".aurora-editorial-photo"), { scale: 1.2 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".aurora-concept-image", start: "top bottom", end: "bottom center", scrub: .8 } });
        reveal(select(".aurora-materials > *"), ".aurora-materials", { y: 60, stagger: .18 });
        gsap.from(select(".aurora-horizon-track"), { y: 45, opacity: 0, duration: 1.2, ease: "power3.out", scrollTrigger: { trigger: ".aurora-horizon-band", start: "top 91%", once: true } });
        gsap.timeline({ defaults: enter, scrollTrigger: { trigger: ".aurora-residence-tabs", start: "top 90%", once: true } })
          .from(select(".aurora-residence-tabs > button"), { y: 30, opacity: 0, stagger: .12 })
          .from(select(".aurora-residence-transition"), { y: 55, opacity: 0, duration: 1.1 }, "-=.25");

        gsap.fromTo(select(".aurora-experience-photo img"), { scale: 1.13, yPercent: -5 }, { yPercent: 5, scale: 1.16, ease: "none", scrollTrigger: { trigger: ".aurora-experiences", start: "top bottom", end: "bottom top", scrub: .8 } });
        gsap.fromTo(select(".aurora-experience-curtain"), { yPercent: 0 }, { yPercent: -101, duration: 1.2, ease: "power4.inOut", scrollTrigger: { trigger: ".aurora-experiences", start: "top 80%", once: true } });
        page.querySelectorAll<HTMLElement>(".aurora-experience-list > div").forEach(row => {
          reveal(row, row, { x: desktop ? 55 : 25, y: 0 });
          gsap.from(row.querySelector(".aurora-experience-rule"), { scaleX: 0, transformOrigin: "left", duration: 1.1, ease: "power3.inOut", scrollTrigger: { trigger: row, start: "top 91%", once: true } });
        });
        reveal(select(".aurora-gallery-tabs > button"), ".aurora-gallery-tabs");
        reveal(select(".aurora-gallery-stage"), ".aurora-gallery-stage", { y: 65, scale: .94, duration: 1.1 });
        gsap.fromTo(select(".aurora-location-image img"), { scale: 1.15, yPercent: -4 }, { scale: 1.10, yPercent: 4, ease: "none", scrollTrigger: { trigger: ".aurora-location", start: "top bottom", end: "bottom top", scrub: .8 } });
        reveal(select(".aurora-location-copy > p:not(.aurora-kicker), .aurora-location-tags > span, .aurora-location-copy > a"), ".aurora-location-copy", { stagger: .1 });
        reveal(select(".aurora-faq-list > details"), ".aurora-faq-list", { x: desktop ? 40 : 0, y: desktop ? 0 : 25, stagger: .13 });
        reveal(select(".aurora-contact-heading > p, .aurora-contact-action > *"), ".aurora-contact", { stagger: .12 });
        reveal(select(".aurora-footer-main > *, .aurora-disclaimer, .aurora-footer-bottom"), ".aurora-footer", { y: 45 });

        // Disclosures can reverse in flight; only this small component animates height.
        const intents = new Map<HTMLDetailsElement, boolean>();
        page.querySelectorAll<HTMLElement>(".aurora-faq-list summary").forEach(summary => {
          const toggle = (event: Event) => {
            event.preventDefault();
            const details = summary.parentElement as HTMLDetailsElement;
            const opening = !(intents.get(details) ?? details.open);
            intents.set(details, opening);
            const current = details.getBoundingClientRect().height;
            details.style.height = "auto"; details.open = true;
            const expanded = details.getBoundingClientRect().height;
            const collapsed = summary.getBoundingClientRect().height + 1;
            details.style.height = `${current}px`; details.style.overflow = "hidden";
            context.add(() => gsap.to(details, { height: opening ? expanded : collapsed, duration: .5, ease: "power3.inOut", overwrite: true,
              onComplete: () => { details.open = opening; intents.delete(details); gsap.set(details, { clearProps: "height,overflow" }); },
            }));
          };
          summary.addEventListener("click", toggle);
          removers.push(() => summary.removeEventListener("click", toggle));
        });
        const observer = new MutationObserver(records => records.forEach(record => {
          const dialog = record.target as HTMLDialogElement;
          if (!dialog.open) return;
          context.add(() => {
            if (dialog.classList.contains("aurora-mobile-menu")) {
              gsap.timeline({ defaults: { ease: "power3.out" } })
                .fromTo(dialog, { xPercent: 100 }, { xPercent: 0, duration: .55 })
                .fromTo(dialog.querySelectorAll("nav a, .aurora-menu-content > .aurora-button"), { y: 25, opacity: 0 }, { y: 0, opacity: 1, stagger: .065, duration: .5 }, .18);
            }
          });
        }));
        page.querySelectorAll("dialog").forEach(dialog => observer.observe(dialog, { attributes: true, attributeFilter: ["open"] }));

        if (finePointer) page.querySelectorAll<HTMLElement>(".aurora-button:not(.aurora-header-cta)").forEach(button => {
          let bounds: DOMRect | undefined;
          const xTo = gsap.quickTo(button, "x", { duration: .45, ease: "power3.out" });
          const yTo = gsap.quickTo(button, "y", { duration: .45, ease: "power3.out" });
          const enterPointer = () => { bounds = button.getBoundingClientRect(); };
          const move = (event: PointerEvent) => { if (bounds) { xTo((event.clientX - bounds.left - bounds.width / 2) * .16); yTo((event.clientY - bounds.top - bounds.height / 2) * .22); } };
          const leave = () => { bounds = undefined; xTo(0); yTo(0); };
          button.addEventListener("pointerenter", enterPointer); button.addEventListener("pointermove", move); button.addEventListener("pointerleave", leave);
          removers.push(() => { button.removeEventListener("pointerenter", enterPointer); button.removeEventListener("pointermove", move); button.removeEventListener("pointerleave", leave); });
        });
        page.dataset.motionReady = "true";
        const refresh = () => ScrollTrigger.refresh();
        page.querySelectorAll<HTMLImageElement>("img").forEach(image => {
          if (!image.complete) { image.addEventListener("load", refresh, { once: true }); removers.push(() => image.removeEventListener("load", refresh)); }
        });
        ScrollTrigger.refresh();
        return () => {
          observer.disconnect(); removers.forEach(remove => remove()); splits.forEach(split => split.revert());
          intents.forEach((opening, details) => { details.open = opening; details.style.removeProperty("height"); details.style.removeProperty("overflow"); });
          delete page.dataset.motionReady;
        };
      }, page);
      cleanup = () => media.revert();
    }
    animate().catch(error => console.error("Não foi possível iniciar as animações do Aurora.", error));
    return () => { disposed = true; cleanup?.(); };
  }, []);
  return <div ref={root} className={className} id="aurora-inicio"><div className="aurora-reading-progress" aria-hidden="true" />{children}</div>;
}
