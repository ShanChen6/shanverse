import * as React from "react";
import { ArrowRight } from "lucide-react";

import { LocalizedLink as Link } from "@/components/i18n/LocalizedLink";
import { cn } from "@/lib/cn";

type SectionHeaderProps = {
  title: React.ReactNode;
  titleId?: string;
  /** Small uppercase label above the title. */
  eyebrow?: React.ReactNode;
  /** Colour of the "view all" link: one accent per content type. */
  tone?: "work" | "write" | "play" | "primary";
  /** One short line under the title. */
  description?: React.ReactNode;
  /** Optional "view all" link on the right of the title. */
  link?: { href: string; label: React.ReactNode };
  /** Optional control on the right instead of (or before) the link, e.g. a view toggle. */
  action?: React.ReactNode;
  className?: string;
};

/** Shared section heading: optional eyebrow, the H2 and a one-line description on the left, an optional link on the right. */
export function SectionHeader({ title, titleId, eyebrow, tone = "primary", description, link, action, className }: SectionHeaderProps) {
  return (
    <div className={cn("flex items-end justify-between gap-4", className)}>
      <div className="min-w-0 space-y-1">
        {eyebrow ? <p className="text-gradient-eyebrow w-max text-xs font-semibold uppercase tracking-[0.08em]">{eyebrow}</p> : null}
        <h2 id={titleId} className="text-xl font-bold tracking-tight sm:text-2xl lg:text-[1.75rem]">{title}</h2>
        {description ? <p className="text-sm text-foreground-secondary sm:text-base">{description}</p> : null}
      </div>
      {action}
      {link ? (
        <Link
          href={link.href}
          className={cn(
            "group tap-area inline-flex shrink-0 items-center gap-1 rounded-sm text-sm font-medium focus-visible:ring-2 focus-visible:ring-primary",
            { work: "text-work", write: "text-write", play: "text-play", primary: "text-primary" }[tone],
          )}
        >
          {link.label} <ArrowRight aria-hidden="true" className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
      ) : null}
    </div>
  );
}
