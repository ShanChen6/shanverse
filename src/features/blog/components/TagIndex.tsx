"use client";

import * as React from "react";
import { Search } from "lucide-react";

import { LocalizedLink as Link } from "@/components/i18n/LocalizedLink";
import { ROUTES } from "@/constants/routes";
import type { BlogFilterOption } from "@/features/blog/blog-search";
import { normalizeSearchText } from "@/features/search/search-text";
import { useI18n } from "@/i18n/client";

type Group = { letter: string; tags: BlogFilterOption[] };

/** All-tags index: quick filter box, A–Z jump row, then tags grouped by letter with post counts. */
export function TagIndex({ groups }: { groups: Group[] }) {
  const { t } = useI18n();
  const [query, setQuery] = React.useState("");
  const needle = normalizeSearchText(query);
  const visible = groups
    .map((group) => ({ ...group, tags: needle ? group.tags.filter((tag) => normalizeSearchText(tag.name).includes(needle)) : group.tags }))
    .filter((group) => group.tags.length);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <label className="flex min-h-11 w-full items-center gap-2 rounded-control border border-border bg-surface px-3 focus-within:ring-2 focus-within:ring-primary lg:max-w-sm">
          <Search aria-hidden="true" className="size-4 text-muted" />
          <span className="sr-only">{t("blog.tagsFilter")}</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} type="search" placeholder={t("blog.tagsFilter")} className="h-full w-full bg-transparent text-sm outline-none placeholder:text-muted" />
        </label>
        <nav aria-label={t("blog.tagsJump")} className="flex flex-wrap gap-1">
          {groups.map((group) => {
            const enabled = visible.some((item) => item.letter === group.letter);
            return enabled ? (
              <a key={group.letter} href={`#tags-${group.letter === "#" ? "other" : group.letter}`} className="inline-flex size-9 items-center justify-center rounded-full text-sm font-medium text-foreground-secondary hover:bg-surface hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary">{group.letter}</a>
            ) : (
              <span key={group.letter} aria-hidden="true" className="inline-flex size-9 items-center justify-center text-sm text-muted/50">{group.letter}</span>
            );
          })}
        </nav>
      </div>

      {visible.length ? (
        <div className="space-y-8">
          {visible.map((group) => (
            <section key={group.letter} id={`tags-${group.letter === "#" ? "other" : group.letter}`} aria-labelledby={`tags-heading-${group.letter}`} className="scroll-mt-24 grid gap-3 border-t border-border pt-5 sm:grid-cols-[4rem_minmax(0,1fr)]">
              <h2 id={`tags-heading-${group.letter}`} className="text-2xl font-bold text-gradient w-max">{group.letter}</h2>
              <ul className="flex flex-wrap gap-2">
                {group.tags.map((tag) => (
                  <li key={tag.slug}>
                    <Link href={ROUTES.BLOG_TAG(tag.slug)} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border bg-surface px-3.5 text-sm text-foreground-secondary transition-colors hover:border-write/50 hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary">
                      {tag.name}
                      <span className="text-xs tabular-nums text-muted">{tag.count}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      ) : (
        <p role="status" className="text-foreground-secondary">{t("blog.tagsNone", { query })}</p>
      )}
    </div>
  );
}
