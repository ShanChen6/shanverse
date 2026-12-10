import * as React from "react";
import { ExternalLink } from "lucide-react";

import type { Reference } from "@/features/blog/post-sections";

function domain(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

/** The post's closing references as a compact bordered list: title, muted domain, external icon. */
export function ReferenceList({ title, items }: { title: string; items: Reference[] }) {
  return (
    <section aria-labelledby="post-references" className="mt-12 border-t border-border pt-10">
      <h2 id="post-references" className="mb-4 text-lg font-semibold tracking-tight text-foreground">{title}</h2>
      <ul className="divide-y divide-border overflow-hidden rounded-card border border-border bg-surface">
        {items.map((item) => (
          <li key={item.url}>
            <a href={item.url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 px-4 py-3 transition-colors hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary">
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium text-foreground group-hover:text-write">{item.title}</span>
                <span className="block truncate text-xs text-muted">{domain(item.url)}</span>
              </span>
              <ExternalLink aria-hidden="true" className="size-4 shrink-0 text-muted" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
