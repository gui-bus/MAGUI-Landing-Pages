"use client";

import { useEffect, useLayoutEffect } from "react";

function scrollToPageTop() {
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

export function ProjectScrollReset({ slug }: { slug: string }) {
  useLayoutEffect(() => {
    scrollToPageTop();
  }, [slug]);

  useEffect(() => {
    scrollToPageTop();
    const frame = window.requestAnimationFrame(scrollToPageTop);
    return () => window.cancelAnimationFrame(frame);
  }, [slug]);

  return null;
}
