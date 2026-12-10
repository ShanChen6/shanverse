"use client";

import * as React from "react";

import { LocalizedLink as Link } from "@/components/i18n/LocalizedLink";
import { ROUTES } from "@/constants/routes";
import { fallbackSlug } from "@/features/blog/blog-search";
import { cn } from "@/lib/cn";

const chip =
  "inline-flex max-w-full items-center rounded-control border border-border bg-surface-elevated px-2 py-0.5 text-xs text-foreground-secondary transition-colors hover:border-write/50 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";

/** Up to `max` tag links, then a "+N" chip whose popover (hover, focus or tap) lists the rest. */
export function TagChips({ tags, max = 3, label }: { tags: string[]; max?: number; label: string }) {
  const [open, setOpen] = React.useState(false);
  const unique = [...new Set(tags.map((tag) => tag.trim()).filter(Boolean))];
  const shown = unique.slice(0, max);
  const rest = unique.slice(max);
  const id = React.useId();
  if (!unique.length) return null;

  return (
    <ul aria-label={label} className="flex min-w-0 flex-wrap items-center gap-1.5">
      {shown.map((tag) => (
        <li key={tag} className="min-w-0"><Link href={ROUTES.BLOG_TAG(fallbackSlug(tag))} className={chip}><span className="truncate">{tag}</span></Link></li>
      ))}
      {rest.length ? (
        <li
          className="relative"
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
          onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
        >
          <button
            type="button"
            aria-expanded={open}
            aria-controls={id}
            aria-label={`${rest.length} more`}
            onClick={() => setOpen((value) => !value)}
            onFocus={() => setOpen(true)}
            className={cn(chip, "cursor-pointer")}
          >
            +{rest.length}
          </button>
          {/* pt-1.5 is a hover bridge so the pointer can travel from the chip to the list. */}
          <div id={id} hidden={!open} className="absolute bottom-full left-0 z-20 pb-1.5">
            <ul className="flex w-max max-w-64 flex-wrap gap-1.5 rounded-card border border-border bg-surface-elevated p-2 shadow-card">
              {rest.map((tag) => (
                <li key={tag}><Link href={ROUTES.BLOG_TAG(fallbackSlug(tag))} className={chip}>{tag}</Link></li>
              ))}
            </ul>
          </div>
        </li>
      ) : null}
    </ul>
  );
}
