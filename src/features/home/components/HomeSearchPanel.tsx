"use client";

import * as React from "react";
import { useRouter } from "next/navigation";

import { Chip } from "@/components/ui/chip";
import { SearchCombobox } from "@/features/search/components/SearchCombobox";
import type { SearchDocument } from "@/features/search/search.types";
import { useI18n } from "@/i18n/client";
import { localizeHref } from "@/i18n/config";

type Scope = "all" | "post" | "project" | "game";

/** Home search: the blog panel's look, over posts, projects and games. Enter searches the blog. */
export function HomeSearchPanel({ documents }: { documents: SearchDocument[] }) {
  const router = useRouter();
  const { locale, t } = useI18n();
  const [input, setInput] = React.useState("");
  const [scope, setScope] = React.useState<Scope>("all");
  const scoped = scope === "all" ? documents : documents.filter((document) => document.type === scope);
  const scopes: Array<[Scope, string]> = [["all", t("home.searchAll")], ["post", t("home.searchPosts")], ["project", t("home.searchProjects")], ["game", t("home.searchGames")]];

  return (
    <section aria-labelledby="home-search-heading" className="contact-beam relative z-20 space-y-5 rounded-panel border border-border bg-surface p-4 shadow-card sm:p-6">
      <div>
        <p className="text-gradient-eyebrow w-max text-xs font-semibold uppercase tracking-[0.08em]">{t("home.searchEyebrow")}</p>
        <h2 id="home-search-heading" className="mt-1 text-xl font-semibold">{t("home.searchTitle")}</h2>
      </div>
      <SearchCombobox
        documents={scoped}
        value={input}
        onValueChange={setInput}
        onSelect={(document) => router.push(localizeHref(document.href, locale))}
        onSubmit={(value) => router.push(localizeHref(`/blog?q=${encodeURIComponent(value)}`, locale))}
        label={t("home.searchPlaceholder")}
        placeholder={t("home.searchPlaceholder")}
        submitLabel={t("home.searchButton")}
        suggestionsLabel={t("search.suggestions")}
        emptyLabel={t("search.noSuggestions")}
        loadingLabel={t("search.loading")}
        clearLabel={t("search.clear")}
        typeLabels={{ post: t("search.typePost"), project: t("search.typeProject"), category: t("search.typeCategory"), tag: t("search.typeTag"), game: t("search.typeGame") }}
      />
      <div role="group" aria-label={t("home.searchTitle")} className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
        {scopes.map(([value, label]) => (
          <Chip key={value} selected={scope === value} onClick={() => setScope(value)}>{label}</Chip>
        ))}
      </div>
    </section>
  );
}
