"use client";

import * as React from "react";
import { ArrowUp } from "lucide-react";

import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/cn";

/** Floating round button, bottom right, shown once the page is scrolled past one screen. */
export function BackToTop() {
  const { t } = useI18n();
  const [visible, setVisible] = React.useState(false);

  React.useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <button
      type="button"
      aria-label={t("common.backToTop")}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      // Scroll the window itself: scrolling to the sticky header would only move a few pixels.
      onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
      className={cn(
        "fixed bottom-[calc(var(--mobile-bottom-nav-height)+env(safe-area-inset-bottom)+1rem)] right-4 z-30 inline-flex size-11 items-center justify-center rounded-full border border-border bg-surface-elevated text-foreground shadow-card transition-[opacity,transform] duration-200 hover:border-primary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary md:bottom-6 md:right-6",
        visible ? "opacity-100" : "pointer-events-none translate-y-2 opacity-0",
      )}
    >
      <ArrowUp aria-hidden="true" className="size-5" />
    </button>
  );
}
