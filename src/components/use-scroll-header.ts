"use client";

import { useEffect, useRef, useState } from "react";

export function useScrollHeader(menuOpen = false) {
  const ref = useRef<HTMLElement>(null);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let lastY = Math.max(0, window.scrollY);
    const update = () => {
      const y = Math.max(0, window.scrollY);
      setScrolled(y > 20);
      if (y <= (ref.current?.offsetHeight || 110)) {
        setHidden(false);
        lastY = y;
      } else if (Math.abs(y - lastY) > 8) {
        setHidden(y > lastY);
        lastY = y;
      }
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return {
    ref,
    "data-hidden": hidden && !menuOpen,
    "data-scrolled": scrolled,
    onFocus: () => setHidden(false),
  };
}
