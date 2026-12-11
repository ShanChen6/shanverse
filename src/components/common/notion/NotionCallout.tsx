import * as React from "react";
import { Info, Lightbulb, OctagonAlert, TriangleAlert } from "lucide-react";

import { cn } from "@/lib/cn";
import type { NotionIcon } from "@/types/notion";

/** Notion callout colour decides the type: yellow/orange warning, green tip, red important, the rest note. */
export type CalloutKind = "note" | "warning" | "tip" | "important";

export function getCalloutKind(color = "default"): CalloutKind {
  if (/yellow|orange/.test(color)) return "warning";
  if (color.includes("green")) return "tip";
  if (/red|pink/.test(color)) return "important";
  return "note";
}

const KINDS: Record<CalloutKind, { Icon: typeof Info; box: string; badge: string }> = {
  note: { Icon: Info, box: "border-write/60 bg-write/10", badge: "text-write" },
  warning: { Icon: TriangleAlert, box: "border-warning bg-warning/10", badge: "text-warning" },
  tip: { Icon: Lightbulb, box: "border-success bg-success/10", badge: "text-success" },
  important: { Icon: OctagonAlert, box: "border-danger bg-danger/10", badge: "text-danger" },
};

type Labels = Record<CalloutKind, string>;

/** One callout look: a lucide icon per type (the Notion emoji is not shown), label, then the text. */
export function NotionCallout({ color, labels, children }: { color?: string; icon?: NotionIcon | null; labels: Labels; children: React.ReactNode }) {
  const kind = getCalloutKind(color);
  const { Icon, box, badge } = KINDS[kind];
  return (
    <aside role="note" aria-label={labels[kind]} className={cn("rounded-card border border-l-4 px-5 py-4 text-foreground", box)}>
      <p className={cn("mb-1 inline-flex items-center gap-2 text-sm font-semibold", badge)}>
        <Icon aria-hidden="true" className="size-4" />
        {labels[kind]}
      </p>
      <div className="leading-7">{children}</div>
    </aside>
  );
}
