"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";

const VISIBLE_LINES = 20;

/** Long code (over 20 lines) starts folded with a fade and a "Show all N lines" button. */
export function CollapsibleCode({ lineCount, showAllLabel, showLessLabel, children }: { lineCount: number; showAllLabel: string; showLessLabel: string; children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  const id = React.useId();
  if (lineCount <= VISIBLE_LINES) return <>{children}</>;
  return (
    <div>
      <div id={id} className="relative overflow-hidden" style={open ? undefined : { maxHeight: `calc(${VISIBLE_LINES} * 1.5rem + 1rem)` }}>
        {children}
        {open ? null : <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-background to-transparent" />}
      </div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-center gap-1.5 border-t border-border bg-surface py-2 text-sm font-medium text-foreground-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
      >
        <ChevronDown aria-hidden="true" className={open ? "size-4 rotate-180 transition-transform" : "size-4 transition-transform"} />
        {open ? showLessLabel : showAllLabel.replace("{n}", String(lineCount))}
      </button>
    </div>
  );
}
