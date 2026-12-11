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
      <div className="grid gap-3.5">
        <label className="flex min-h-11 w-full items-center gap-2 rounded-control border border-input-border bg-surface px-3 focus-within:ring-2 focus-within:ring-primary sm:max-w-[420px]">
          <Search aria-hidden="true" className="size-4 text-muted" />
          <span className="sr-only">{t("blog.tagsFilter")}</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} type="search" placeholder={t("blog.tagsFilter")} className="h-full w-full bg-transparent text-sm outline-none placeholder:text-muted" />
        </label>
        {needle ? null : <nav aria-label={t("blog.tagsJump")} className="flex flex-wrap gap-1">
          {groups.map((group) => {
            const enabled = visible.some((item) => item.letter === group.letter);
            return enabled ? (
              <a key={group.letter} href={`#tags-${group.letter === "#" ? "other" : group.letter}`} className="grid h-8 min-w-8 place-items-center rounded-control text-[0.8125rem] font-semibold text-foreground-secondary hover:bg-surface-hover hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary">{group.letter}</a>
            ) : null;
          })}
        </nav>}
      </div>

      {visible.length ? (
        <div className="grid gap-7">
          {visible.map((group) => (
            <section key={group.letter} id={`tags-${group.letter === "#" ? "other" : group.letter}`} aria-labelledby={`tags-heading-${group.letter}`} className="scroll-mt-24 grid items-start gap-2 sm:grid-cols-[3rem_minmax(0,1fr)] sm:gap-4">
              <h2 id={`tags-heading-${group.letter}`} className="text-[1.375rem] font-bold leading-9 text-muted">{group.letter}</h2>
              <ul className="flex flex-wrap gap-2">
                {group.tags.map((tag) => (
                  <li key={tag.slug}>
                    <Link href={ROUTES.BLOG_TAG(tag.slug)} className="inline-flex min-h-9 items-center gap-2 rounded-full border border-border px-3.5 text-sm text-foreground-secondary transition-colors hover:border-[#4A6BB8] hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary">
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
