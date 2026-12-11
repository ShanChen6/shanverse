import * as React from "react";

import { cn } from "@/lib/cn";

/**
 * The one filter/choice chip of the site: a pill, 44px tall on touch screens, brand gradient with white text when selected.
 * Use `chipClassName` on elements that are not buttons (for example the label of a radio input).
 */
export function chipClassName(selected: boolean, className?: string) {
  return cn(
    "relative isolate inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border px-4 text-sm font-medium transition-colors duration-200 sm:min-h-10",
    // The gradient sits on a layer that fades in, since a background gradient itself can't transition.
    "before:absolute before:-inset-px before:-z-10 before:rounded-full before:bg-gradient-active before:transition-opacity before:duration-200 motion-reduce:before:transition-none",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    selected
      ? "border-transparent bg-surface text-white before:opacity-100"
      : "border-border bg-surface text-foreground-secondary before:opacity-0 hover:border-primary/50 hover:text-foreground",
    className,
  );
}

type ChipProps = Omit<React.ComponentProps<"button">, "type"> & {
  selected?: boolean;
  /** Optional count shown after the label. */
  count?: React.ReactNode;
};

export function Chip({ selected = false, count, className, children, ...props }: ChipProps) {
  return (
    <button type="button" aria-pressed={selected} className={chipClassName(selected, className)} {...props}>
      {children}
      {count !== undefined && count !== null ? <span className={cn("text-xs", selected ? "rounded-full bg-black/25 px-1.5 py-0.5 text-white" : "opacity-75")}>{count}</span> : null}
    </button>
  );
}
