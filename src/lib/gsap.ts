"use client";

import { useLayoutEffect, useEffect, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/**
 * Runs GSAP code scoped to a section and reverts every tween, timeline and
 * ScrollTrigger on unmount. Animations only run when the visitor has not asked
 * for reduced motion; otherwise content is shown in its final state.
 */
export function useSectionMotion(
  scope: RefObject<HTMLElement | null>,
  setup: (ctx: { mm: gsap.MatchMedia; root: HTMLElement }) => void,
  deps: unknown[] = []
) {
  useIsoLayoutEffect(() => {
    const root = scope.current;
    if (!root) return;
    const mm = gsap.matchMedia(root);
    setup({ mm, root });
    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/** Split a headline into masked words for kinetic reveals (server-safe markup). */
export function splitWords(text: string) {
  return text.split(" ").map((word, i) => ({ word, key: `${word}-${i}` }));
}

/** Fade-and-rise every `.ir-reveal` inside root as it enters the viewport. Call inside mm.add(MOTION_OK). */
export function revealOnScroll(root: HTMLElement) {
  const items = root.querySelectorAll<HTMLElement>(".ir-reveal");
  if (!items.length) return;
  ScrollTrigger.batch(items, {
    start: "top 90%",
    once: true,
    onEnter: (els) =>
      gsap.to(els, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.08, overwrite: true }),
  });
}
