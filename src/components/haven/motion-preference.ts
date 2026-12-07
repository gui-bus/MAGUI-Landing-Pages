"use client";

import { useSyncExternalStore } from "react";

let preference: boolean | undefined;
const eventName = "haven:motion-preference";
function getSnapshot() {
  return preference ?? window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function subscribe(callback: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", callback);
  window.addEventListener(eventName, callback);
  return () => {
    media.removeEventListener("change", callback);
    window.removeEventListener(eventName, callback);
  };
}
export function useHavenReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, () => true);
}
export function setHavenReducedMotion(value: boolean) {
  preference = value;
  window.dispatchEvent(new Event(eventName));
}
