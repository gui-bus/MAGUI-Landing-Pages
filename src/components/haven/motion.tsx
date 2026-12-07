"use client";

import { useEffect, type ReactNode } from "react";
import { motion } from "framer-motion";
import { useHavenReducedMotion } from "./motion-preference";

export function HavenMotion() {
  const reduced = useHavenReducedMotion();
  useEffect(() => {
    const page = document.querySelector<HTMLElement>("[data-haven-page]");
    if (!page) return;
    page.dataset.motion = reduced ? "reduced" : "soft";
    if (reduced) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;

    async function start() {
      const [{ gsap }, { ScrollTrigger }, { SplitText }] = await Promise.all([
        import("gsap"), import("gsap/ScrollTrigger"), import("gsap/SplitText"),
      ]);
      await document.fonts.ready;
      if (disposed || !page) return;
      gsap.registerPlugin(ScrollTrigger, SplitText);
      const context = gsap.context(() => {
        const q = gsap.utils.selector(page);
        const splits: ReturnType<typeof SplitText.create>[] = [];
        const media = gsap.matchMedia();
        if (window.scrollY < 80) {
          const heading = q("[data-hn-title]")[0];
          if (heading) heading.setAttribute("aria-label", heading.getAttribute("aria-label") || heading.innerText.replace(/\s+/g, " ").trim());
          if (heading) splits.push(SplitText.create(heading, {
            type: "lines", mask: "lines", autoSplit: true, aria: "none",
            onSplit: split => gsap.from(split.lines, { yPercent: 65, opacity: 0, stagger: 0.08, duration: 0.7, ease: "power3.out", clearProps: "transform,opacity" }),
          }));
          gsap.timeline({ defaults: { duration: 0.65, ease: "power3.out" } })
            .from(q("[data-hn-intro]"), { y: 12, autoAlpha: 0, stagger: 0.07, clearProps: "transform,opacity,visibility" }, 0.15)
            .from(q("[data-hn-hero-visual]"), { autoAlpha: 0, duration: 1, clearProps: "opacity,visibility" }, 0)
            .from(q("[data-hn-hero-visual] img"), { scale: 1.025, duration: 1.5, clearProps: "transform" }, 0);
        }
        q("[data-hn-heading]").forEach((heading: HTMLElement) => {
          heading.setAttribute("aria-label", heading.innerText.replace(/\s+/g, " ").trim());
          splits.push(SplitText.create(heading, {
            type: "lines", mask: "lines", autoSplit: true, aria: "none",
            onSplit: split => gsap.from(split.lines, { yPercent: 100, duration: 0.85, stagger: 0.08, ease: "power3.out", clearProps: "transform", scrollTrigger: { trigger: heading, start: "top 92%", once: true } }),
          }));
        });
        q("[data-hn-photo]").forEach((frame: HTMLElement) => {
          const photo = frame.querySelector("img");
          const box = frame.querySelector(".hn-team-frame, .hn-first-photo-frame") || frame;
          const reveal = gsap.timeline({ scrollTrigger: { trigger: frame, start: "top 85%", once: true } });
          reveal.from(box, { clipPath: "inset(0 0 0 100%)", duration: 1.05, ease: "power3.inOut", clearProps: "clipPath" }, 0);
          if (photo) reveal.fromTo(photo, { scale: 1.12 }, { scale: 1.065, duration: 1.55, ease: "power3.out" }, 0);
          const caption = frame.querySelector("figcaption");
          if (caption) reveal.from(caption, { y: 20, autoAlpha: 0, duration: .7, clearProps: "transform,opacity,visibility" }, .6);
        });
        const space = q("[data-hn-space]")[0];
        if (space) {
          gsap.from(space, { clipPath: "inset(0 100% 0 0)", duration: 1.15, ease: "power3.inOut", clearProps: "clipPath", scrollTrigger: { trigger: space, start: "top 85%", once: true } });
        }
        q("[data-hn-reveal], .hn-about-heading, .hn-about-footnote, .hn-about-story>p:not(.hn-eyebrow), .hn-about-story>.hn-text-link, .hn-services-heading>p, .hn-service-tabs, .hn-service-panel, .hn-first-reader-label, .hn-space-top, .hn-space-copy>p, .hn-space-copy>.hn-text-link, .hn-space-closing, .hn-planner-intro>p:not(.hn-eyebrow), .hn-planner-note, .hn-preference-panel>h3, .hn-preference-panel>p, .hn-preference-panel>.hn-button").forEach((element: HTMLElement) => {
          gsap.from(element, { y: 22, autoAlpha: 0, duration: .95, ease: "power3.out", clearProps: "transform,opacity,visibility", scrollTrigger: { trigger: element, start: "top 93%", once: true } });
        });
        q(".hn-accordion, .hn-preferences").forEach((group: HTMLElement) => {
          gsap.from(group.children, { y: 20, autoAlpha: 0, duration: .85, stagger: .09, ease: "power3.out", clearProps: "transform,opacity,visibility", scrollTrigger: { trigger: group, start: "top 91%", once: true } });
        });
        q("[data-hn-divider]").forEach((divider: HTMLElement) => {
          gsap.from(divider, { scaleX: .85, autoAlpha: 0, duration: 1.1, ease: "power3.out", clearProps: "transform,opacity,visibility", scrollTrigger: { trigger: divider, start: "top 95%", once: true } });
        });
        media.add("(min-width: 900px) and (pointer: fine)", () => {
          q("[data-hn-photo] img").forEach((photo: HTMLElement) => {
            gsap.fromTo(photo, { yPercent: 2.5 }, { yPercent: -2.5, ease: "none", scrollTrigger: { trigger: photo.closest("[data-hn-photo]"), start: "top bottom", end: "bottom top", scrub: 1.2 } });
          });
          const spaceImage = space?.querySelector("img");
          if (spaceImage) gsap.fromTo(spaceImage, { scale: 1.07, yPercent: 2.5 }, { scale: 1.07, yPercent: -2.5, ease: "none", scrollTrigger: { trigger: space, start: "top bottom", end: "bottom top", scrub: 1.2 } });
          q(".hn-blue-atmosphere").forEach((atmosphere: HTMLElement) => {
            if (atmosphere.closest("header")) return;
            gsap.fromTo(atmosphere, { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: atmosphere.parentElement, start: "top bottom", end: "bottom top", scrub: 1.8 } });
          });
        });
        const progress = q(".hn-scroll-progress")[0];
        if (progress) gsap.to(progress, { scaleX: 1, ease: "none", scrollTrigger: { trigger: page, start: "top top", end: "bottom bottom", scrub: .5 } });
        const refresh = () => ScrollTrigger.refresh();
        const images = [...page.querySelectorAll("img")];
        const details = [...page.querySelectorAll("details")];
        images.forEach(image => image.addEventListener("load", refresh));
        details.forEach(detail => detail.addEventListener("toggle", refresh));
        window.addEventListener("haven:layout", refresh);
        ScrollTrigger.refresh();
        return () => {
          splits.forEach(split => split.revert());
          images.forEach(image => image.removeEventListener("load", refresh));
          details.forEach(detail => detail.removeEventListener("toggle", refresh));
          window.removeEventListener("haven:layout", refresh);
          media.revert();
        };
      }, page);
      cleanup = () => context.revert();
    }
    start().catch(error => { cleanup?.(); console.error("Haven: falha ao iniciar movimento suave", error); });
    return () => { disposed = true; cleanup?.(); };
  }, [reduced]);
  return <div className="hn-scroll-progress" aria-hidden="true" />;
}

// Compatibility for the previous sections, which are not mounted by the new page.
export function HavenReveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useHavenReducedMotion();
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : 0.6, delay }}>{children}</motion.div>;
}
export const HavenImageReveal = HavenReveal;
