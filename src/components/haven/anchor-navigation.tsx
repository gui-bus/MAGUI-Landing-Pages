"use client";

import { useEffect } from "react";
import { useHavenReducedMotion } from "./motion-preference";

export function HavenAnchorNavigation() {
  const reduced = useHavenReducedMotion();
  useEffect(() => {
    let alive = true;
    let request = 0;
    let tween: { kill: () => void } | undefined;
    let menuWait: (() => void) | undefined;
    const ready = reduced ? null : Promise.all([import("gsap"), import("gsap/ScrollToPlugin")]).then(([{ gsap }, { ScrollToPlugin }]) => {
      gsap.registerPlugin(ScrollToPlugin);
      return gsap;
    });

    function navigate(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || !(event.target instanceof Element)) return;
      const anchor = event.target.closest<HTMLAnchorElement>("a[href^='#']");
      if (!anchor?.closest(".hn-page, .hn-mobile-menu")) return;
      const sharedTop = anchor.classList.contains("hn-back-top");
      if (sharedTop && !reduced) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.getElementById(decodeURIComponent(href.slice(1)));
      if (!target) return;
      event.preventDefault();
      const currentRequest = ++request;
      tween?.kill();
      if (menuWait) { window.removeEventListener("haven:menu-closed", menuWait); menuWait = undefined; }
      const updateHash = () => { if (window.location.hash !== href) window.history.pushState(null, "", href); };
      const destination = () => Math.max(0, target.getBoundingClientRect().top + window.scrollY - (target.id === "inicio" ? 0 : (document.querySelector(".hn-header")?.getBoundingClientRect().height || 72) + 22));
      const start = () => {
        if (!alive || currentRequest !== request || !target.isConnected) return;
        if (reduced) {
          window.scrollTo({ top: destination(), behavior: "instant" });
          if (sharedTop) window.history.replaceState(null, "", window.location.pathname + window.location.search);
          else updateHash();
          return;
        }
        ready?.then(gsap => {
          if (!alive || currentRequest !== request || !target.isConnected) return;
          const y = destination();
          document.documentElement.classList.add("hn-anchor-scrolling");
          const restoreScroll = () => document.documentElement.classList.remove("hn-anchor-scrolling");
          tween = gsap.to(window, { scrollTo: { y, autoKill: true }, duration: Math.min(1.35, .75 + Math.abs(y - window.scrollY) / 7000), ease: "power3.inOut", overwrite: "auto", onComplete: () => { restoreScroll(); updateHash(); }, onInterrupt: restoreScroll });
        }).catch(() => {
          if (alive && currentRequest === request) { window.scrollTo({ top: destination(), behavior: "smooth" }); updateHash(); }
        });
      };
      if (anchor.closest(".hn-mobile-menu")) {
        menuWait = () => { menuWait = undefined; start(); };
        window.addEventListener("haven:menu-closed", menuWait, { once: true });
      } else start();
    }

    document.addEventListener("click", navigate, true);
    return () => { alive = false; request++; tween?.kill(); if (menuWait) window.removeEventListener("haven:menu-closed", menuWait); document.documentElement.classList.remove("hn-anchor-scrolling"); document.removeEventListener("click", navigate, true); };
  }, [reduced]);
  return null;
}
