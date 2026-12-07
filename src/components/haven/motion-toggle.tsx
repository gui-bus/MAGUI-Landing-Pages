"use client";

import { setHavenReducedMotion, useHavenReducedMotion } from "./motion-preference";

export function HavenMotionToggle() {
  const reduced = useHavenReducedMotion();
  return (
    <button type="button" className="hn-motion-toggle" aria-pressed={reduced} onClick={() => setHavenReducedMotion(!reduced)}>
      <span aria-hidden="true" className="hn-toggle-track"><span /></span>
      Reduzir movimento
    </button>
  );
}
