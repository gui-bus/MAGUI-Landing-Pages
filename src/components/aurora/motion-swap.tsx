"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function AuroraMotionSwap({ children, motionKey, className }: {
  children: ReactNode; motionKey: string; className?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let cancelled = false;
    let revert: (() => void) | undefined;
    import("gsap").then(({ gsap }) => {
      if (cancelled || !root.current) return;
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(root.current, { opacity: .15, y: 18, scale: 1.025 }, { opacity: 1, y: 0, scale: 1, duration: .7, ease: "power3.out", clearProps: "transform,opacity,visibility" });
      }, root);
      revert = () => media.revert();
    });
    return () => { cancelled = true; revert?.(); };
  }, [motionKey]);
  return <div ref={root} className={className}>{children}</div>;
}
