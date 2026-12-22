"use client";

import { useEffect } from "react";

export function PowervetMotion() {
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("pvt-in");
        observer.unobserve(entry.target);
      }
    }, { threshold: .18 });

    document.querySelectorAll("[data-pvt-reveal]").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return null;
}
