import * as React from "react";
import type { Metadata } from "next";
import { Lightbulb } from "lucide-react";

import { LocalizedLink as Link } from "@/components/i18n/LocalizedLink";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { PageContainer, PageHeader } from "@/components/layout";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { buildPageMetadata } from "@/config/seo.config";
import { ROUTES } from "@/constants/routes";
import { GROUPS, groupsOf } from "@/features/games/categories";
import { GameCard } from "@/features/games/components/GameCard";
import { GamesCatalog } from "@/features/games/components/GamesCatalog";
import { GAMES } from "@/features/games/games.config";
import { getTranslator } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getTranslator();
  return buildPageMetadata({
    locale,
    path: ROUTES.GAMES,
    title: t("metadata.gamesTitle"),
    description: t("metadata.gamesDescription"),
    keywords: ["Shanverse", "mini game", "puzzle", "2048", "minesweeper", "sokoban", "typing test", "memory game", "snake", "tower of hanoi", "browser game"],
  });
}

export default async function GamesPage() {
  const { t } = await getTranslator();
  const [lead, ...sides] = GAMES.filter((game) => game.featured).slice(0, 3);

  return (
    <PageContainer>
      <Breadcrumb items={[{ label: t("common.home"), href: ROUTES.HOME }, { label: t("common.games") }]} />

      <PageHeader eyebrow={t("games.eyebrow")} title={t("games.title")} description={t("games.description")} />

      <GamesCatalog
        groups={GROUPS.map((group) => ({ id: group.id, label: t(group.labelKey) }))}
        allLabel={t("games.catAll")}
        chipsLabel={t("games.catChips")}
        recent={{ eyebrow: t("games.recentEyebrow"), title: t("games.recent"), description: t("games.recentDescription") }}
        more={{ eyebrow: t("games.moreEyebrow"), title: t("games.moreTitle"), description: t("games.moreDescription") }}
        picked={{ eyebrow: t("games.groupEyebrow"), description: t("games.groupDescription") }}
        featured={
          lead ? (
            <section aria-labelledby="games-featured" className="space-y-6">
              <SectionHeader titleId="games-featured" eyebrow={t("games.featuredEyebrow")} title={t("games.featuredTitle")} description={t("games.featuredDescription")} tone="play" />
              <div className="grid gap-4 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
                <GameCard game={lead} variant="lead" priority />
                {sides.length ? <div className="grid gap-4 sm:grid-cols-2 lg:auto-rows-fr lg:grid-cols-1">{sides.map((game) => <GameCard key={game.slug} game={game} variant="side" />)}</div> : null}
              </div>
            </section>
          ) : null
        }
        items={GAMES.map((game) => ({
          slug: game.slug,
          groups: groupsOf(game),
          featured: Boolean(game.featured) && [lead, ...sides].includes(game),
          card: <GameCard game={game} />,
        }))}
        trailing={
          <div className="flex flex-col items-center justify-center gap-3 rounded-card border border-dashed border-border bg-surface p-6 text-center text-sm text-foreground-secondary">
            <Lightbulb aria-hidden="true" className="size-6 text-play" />
            <p className="max-w-56">{t("games.comingSoon")}</p>
            <Link href={ROUTES.CONTACT} className="font-semibold text-play hover:underline focus-visible:ring-2 focus-visible:ring-primary">
              {t("common.contactMe")}
            </Link>
          </div>
        }
      />
    </PageContainer>
  );
}
