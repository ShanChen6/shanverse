"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, X } from "lucide-react";

import { LocalizedLink as Link } from "@/components/i18n/LocalizedLink";
import { ROUTES } from "@/constants/routes";

import { Chip } from "@/components/ui/chip";
import { useI18n } from "@/i18n/client";
import { localizeHref } from "@/i18n/config";
import { normalizeSearchText } from "@/features/search/search-text";
import { SearchCombobox } from "@/features/search/components/SearchCombobox";
import type { SearchDocument } from "@/features/search/search.types";
import { blogHref, type BlogQuery } from "@/features/blog/blog-query";
import type { BlogFilterOption } from "@/features/blog/blog-search";

type Props = {
  query: BlogQuery;
  categories: BlogFilterOption[];
  documents: SearchDocument[];
  totalPosts: number;
};

export function BlogSearchPanel({ query, categories, documents, totalPosts }: Props) {
  const router = useRouter();
  const { locale, t } = useI18n();
  const [input, setInput] = React.useState(query.q);

  React.useEffect(() => setInput(query.q), [query.q, query.category, query.tag]);

  const navigate = (next: Partial<BlogQuery>) => {
    router.push(localizeHref(blogHref(query, { ...next, page: 1 }), locale));
  };

  const hasActiveFilters = Boolean(query.q || query.category || query.tag);

  return (
    <section aria-labelledby="blog-search-heading" className="contact-beam relative z-20 space-y-5 rounded-panel border border-border bg-surface p-4 shadow-card sm:p-6">
      <div>
        <p className="text-gradient-eyebrow w-max text-xs font-semibold uppercase tracking-[0.08em]">{t("blog.searchEyebrow")}</p>
        <h2 id="blog-search-heading" className="mt-1 text-xl font-semibold">{t("blog.searchTitle")}</h2>
      </div>

      <SearchCombobox
        documents={documents}
        value={input}
        onValueChange={setInput}
        onSelect={(document) => router.push(localizeHref(document.href, locale))}
        onSubmit={(value) => navigate({ q: value })}
        label={t("blog.searchLabel")}
        placeholder={t("blog.searchPlaceholder")}
        submitLabel={t("blog.searchButton")}
        suggestionsLabel={t("search.suggestions")}
        emptyLabel={t("search.noSuggestions")}
        loadingLabel={t("search.loading")}
        clearLabel={t("search.clear")}
        typeLabels={{ post: t("search.typePost"), project: t("search.typeProject"), category: t("search.typeCategory"), tag: t("search.typeTag"), game: t("search.typeGame") }}
      />

      <div>
        <p id="blog-category-label" className="sr-only">{t("blog.categories")}</p>
        <div role="group" aria-labelledby="blog-category-label" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          <Chip selected={!query.category} count={totalPosts} onClick={() => navigate({ category: "" })}>
            {t("blog.allPosts")}
          </Chip>
          {categories.filter((category) => category.count > 0).map((category) => {
            const active = normalizeSearchText(query.category) === normalizeSearchText(category.slug) || normalizeSearchText(query.category) === normalizeSearchText(category.name);
            return <Chip key={category.slug} selected={active} count={category.count} onClick={() => navigate({ category: active ? "" : category.slug })}>
              {category.name}
            </Chip>;
          })}
          <Link href={ROUTES.BLOG_TAGS} className="group inline-flex min-h-11 shrink-0 items-center gap-1 rounded-full px-3 text-sm font-medium text-write focus-visible:ring-2 focus-visible:ring-primary sm:min-h-10">
            {t("blog.allTags")}
            <ArrowRight aria-hidden="true" className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>

      {hasActiveFilters ? <div className="flex flex-wrap items-center gap-2 border-t border-border pt-4 text-sm">
        <span className="text-foreground-secondary">{t("blog.activeFilters")}</span>
        {query.q ? <button type="button" onClick={() => navigate({ q: "" })} className="inline-flex min-h-9 items-center gap-1 rounded-full border border-border bg-background px-3 focus-visible:ring-2 focus-visible:ring-primary">“{query.q}” <X className="size-3.5" aria-hidden="true" /></button> : null}
        {query.category ? <button type="button" onClick={() => navigate({ category: "" })} className="inline-flex min-h-9 items-center gap-1 rounded-full border border-border bg-background px-3 focus-visible:ring-2 focus-visible:ring-primary">{categories.find((item) => normalizeSearchText(item.slug) === normalizeSearchText(query.category))?.name ?? query.category}<X className="size-3.5" aria-hidden="true" /></button> : null}
        {query.tag ? <button type="button" onClick={() => navigate({ tag: "" })} className="inline-flex min-h-9 items-center gap-1 rounded-full border border-border bg-background px-3 focus-visible:ring-2 focus-visible:ring-primary">{query.tag} <X className="size-3.5" aria-hidden="true" /></button> : null}
        <button type="button" onClick={() => router.push(localizeHref("/blog", locale))} className="min-h-9 rounded-sm font-semibold text-primary hover:underline focus-visible:ring-2 focus-visible:ring-primary">{t("common.clearAll")}</button>
      </div> : null}
    </section>
  );
}
