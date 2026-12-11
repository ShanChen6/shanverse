"use client";

import * as React from "react";
import { usePathname } from "next/navigation";

const SELECTOR = "main section";
const KEYFRAMES: Keyframe[] = [
  { opacity: 0, transform: "translateY(8px)" },
  { opacity: 1, transform: "none" },
];

/**
 * Fades sections up 8px the first time they scroll into view. Only sections that start below the
 * fold animate. It uses the Web Animations API with no fill, so it never changes React-owned
 * attributes (no hydration mismatch) and leaves no transform behind (a lasting transform would
 * create stacking contexts that put later sections over dropdowns such as the search suggestions).
 */
export function RevealOnScroll() {
  const pathname = usePathname();

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fold = window.innerHeight;
    // Outermost sections only: a nested section animates with its parent.
    const sections = Array.from(document.querySelectorAll<HTMLElement>(SELECTOR)).filter(
      (section) => !section.parentElement?.closest(SELECTOR) && section.getBoundingClientRect().top > fold,
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        entry.target.animate(KEYFRAMES, { duration: 250, easing: "ease-out" });
      }
    });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
