import * as React from "react";
import { ArrowLeft, type LucideIcon } from "lucide-react";

import { LocalizedLink as Link } from "@/components/i18n/LocalizedLink";
import { cn } from "@/lib/cn";

export type DetailFact = { icon: LucideIcon; label: string; value: React.ReactNode };

type DetailFactsProps = {
  /** Accessible name for the column, usually the page title. */
  label: string;
  back: { href: string; label: string };
  facts: DetailFact[];
  /** Extra blocks under the facts (share buttons, tags, stack), each separated by a hairline. */
  sections?: Array<{ title?: string; content: React.ReactNode } | null | false>;
  /** Text colour class of the content type (text-write, text-work, text-play). */
  accentClassName: string;
};

/**
 * Left column of the post, project and game detail pages on wide screens (>= 1440px): a back link and a
 * sticky card with the facts a reader looks for mid-page, so the column is not left empty.
 * Hidden below 1440px, where the same facts sit in the page header.
 */
export function DetailFacts({ label, back, facts, sections = [], accentClassName }: DetailFactsProps) {
  const blocks = sections.filter((section): section is { title?: string; content: React.ReactNode } => Boolean(section));
  return (
    <aside aria-label={label} className="sticky top-24 hidden min-w-0 flex-col items-start gap-4 self-start text-sm min-[90rem]:flex">
      <Link href={back.href} className={cn("tap-area inline-flex items-center gap-1.5 rounded-control font-semibold focus-visible:ring-2 focus-visible:ring-primary", accentClassName)}>
        <ArrowLeft aria-hidden="true" className="size-4" />
        {back.label}
      </Link>
      <div className="w-full rounded-card border border-border bg-surface p-4">
        <dl className="grid gap-3.5">
          {facts.map(({ icon: Icon, label: factLabel, value }) => (
            <div key={factLabel} className="grid grid-cols-[16px_minmax(0,1fr)] gap-x-2.5">
              <Icon aria-hidden="true" className={cn("mt-0.5 size-4", accentClassName)} />
              <div className="min-w-0">
                <dt className="text-xs text-muted">{factLabel}</dt>
                <dd className="mt-0.5 break-words text-[0.8125rem] font-medium leading-5 text-foreground">{value}</dd>
              </div>
            </div>
          ))}
        </dl>
        {blocks.map((section, index) => (
          <div key={section.title ?? index} className="mt-4 border-t border-border pt-4">
            {section.title ? <p className="mb-2.5 text-xs text-muted">{section.title}</p> : null}
            {section.content}
          </div>
        ))}
      </div>
    </aside>
  );
}
