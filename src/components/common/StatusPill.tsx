import * as React from "react";

import { cn } from "@/lib/cn";

/** A project's status as a small pill with a coloured dot: green when done, gold while in progress. */
export function StatusPill({ status, className }: { status: string; className?: string }) {
  const key = status.toLowerCase().replace(/[^a-z]/g, "");
  const tone = key.includes("complete") || key === "done" || key === "live"
    ? "border-success/30 bg-success/10 text-success"
    : key.includes("progress") || key.includes("building")
      ? "border-work/30 bg-work/10 text-work"
      : "border-border bg-surface-elevated text-foreground-secondary";
  return (
    <span className={cn("inline-flex w-max items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium", tone, className)}>
      <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}
