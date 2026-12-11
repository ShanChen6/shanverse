"use client";

import * as React from "react";
import dynamic from "next/dynamic";

const HeroSpaceScene = dynamic(
  () => import("./HeroSpaceScene").then((module) => module.HeroSpaceScene),
  { ssr: false },
);

const WIDE = "(min-width: 768px)";

function subscribe(callback: () => void) {
  const query = window.matchMedia(WIDE);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

export function HeroSpaceBackdrop() {
  // The animated scene is only loaded on wider screens; phones keep the light static starfield.
  const animated = React.useSyncExternalStore(
    subscribe,
    () => window.matchMedia(WIDE).matches,
    () => false,
  );
  // three.js (~500 KB) waits until the browser is idle, so it never competes with the page's own
  // scripts and images; the static starfield shows until then.
  const [idle, setIdle] = React.useState(false);
  React.useEffect(() => {
    if (!animated) return;
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(() => setIdle(true), { timeout: 2500 });
      return () => window.cancelIdleCallback(id);
    }
    const id = setTimeout(() => setIdle(true), 1200);
    return () => clearTimeout(id);
  }, [animated]);

  return (
    <div
      aria-hidden="true"
      className="hero-space-backdrop pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="hero-space-fallback absolute inset-0" />
      {animated && idle ? <HeroSpaceScene /> : null}
    </div>
  );
}
