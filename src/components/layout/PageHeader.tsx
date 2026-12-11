import * as React from "react";

import { cn } from "@/lib/cn";

type PageHeaderProps = {
  title: React.ReactNode;
  /** Small gradient label above the title. */
  eyebrow?: React.ReactNode;
  description?: React.ReactNode;
  /** Small content on the right of the title, such as a count or a link. */
  actions?: React.ReactNode;
  titleId?: string;
  className?: string;
};

/** Shared page heading: the H1 and one line of description, with optional actions on the right. */
export function PageHeader({ title, eyebrow, description, actions, titleId, className }: PageHeaderProps) {
  return (
    <header className={cn("flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between", className)}>
      <div className="max-w-3xl space-y-2">
        {eyebrow ? <p className="text-gradient-eyebrow w-max text-xs font-semibold uppercase tracking-[0.08em]">{eyebrow}</p> : null}
        <h1 id={titleId} className="text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">{title}</h1>
        {description ? <p className="text-pretty leading-relaxed text-foreground-secondary sm:text-[1.0625rem]">{description}</p> : null}
      </div>
      {actions ? <div className="flex shrink-0 flex-wrap items-center gap-3">{actions}</div> : null}
    </header>
  );
}
