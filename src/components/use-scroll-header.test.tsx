import { act, renderHook } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { useScrollHeader } from "./use-scroll-header";

function scrollTo(y: number) {
  Object.defineProperty(window, "scrollY", { configurable: true, value: y });
  act(() => { window.dispatchEvent(new Event("scroll")); });
}

afterEach(() => scrollTo(0));

it("hides downwards, ignores small movements and reappears upwards or at the top", () => {
  const { result } = renderHook(() => useScrollHeader());
  scrollTo(300);
  expect(result.current["data-hidden"]).toBe(true);
  expect(result.current["data-scrolled"]).toBe(true);
  scrollTo(296);
  expect(result.current["data-hidden"]).toBe(true);
  scrollTo(280);
  expect(result.current["data-hidden"]).toBe(false);
  scrollTo(400);
  expect(result.current["data-hidden"]).toBe(true);
  scrollTo(0);
  expect(result.current["data-hidden"]).toBe(false);
  expect(result.current["data-scrolled"]).toBe(false);
});

it("keeps navigation visible with an open menu and restores it on keyboard focus", () => {
  const { result, rerender } = renderHook(({ open }) => useScrollHeader(open), { initialProps: { open: false } });
  scrollTo(300);
  rerender({ open: true });
  expect(result.current["data-hidden"]).toBe(false);
  rerender({ open: false });
  expect(result.current["data-hidden"]).toBe(true);
  act(() => result.current.onFocus());
  expect(result.current["data-hidden"]).toBe(false);
});
