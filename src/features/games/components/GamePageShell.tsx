import * as React from "react";
import { ArrowLeft, Info } from "lucide-react";

import { LocalizedLink as Link } from "@/components/i18n/LocalizedLink";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { PageContainer } from "@/components/layout/PageContainer";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildAbsoluteUrl } from "@/config/seo.config";
import { ROUTES } from "@/constants/routes";
import { getTranslator } from "@/i18n/server";

import { SectionHeader } from "@/components/layout/SectionHeader";
import { AutoHideScrollArea } from "@/components/ui/AutoHideScrollArea";
import { GROUPS, mainGroupOf } from "../categories";
import { GAMES, relatedGames } from "../games.config";
import { GameCard, GameControls, TianwuOpponent } from "./GameCard";
import { GameRulesSheet } from "./GameRulesSheet";
import { PlayTracker } from "./PlayTracker";

type GamePageShellProps = {
  path: string;
  title: string;
  intro: string;
  description: string;
  genre: string;
  steps: string[];
  savedNote: string;
  /** Extra content at the end of the "how to play" box, e.g. a list of piece states. */
  rulesExtra?: React.ReactNode;
  children: React.ReactNode;
};

/**
 * Shared layout for a game page.
 * Mobile: a sticky top bar (back + rules sheet) replaces the site header, the title and the game follow.
 * Tablet: breadcrumb, the title, the game, then the "how to play" box.
 * From 1024px: the game on the left and "how to play" in a sticky column on the right, at the page width.
 */
export async function GamePageShell({ path, title, intro, description, genre, steps, savedNote, rulesExtra, children }: GamePageShellProps) {
  const { locale, t } = await getTranslator();
  const slug = path.split("/").filter(Boolean).pop() ?? "";
  const game = GAMES.find((entry) => entry.slug === slug);
  const group = game ? GROUPS.find((entry) => entry.id === mainGroupOf(game)) : undefined;
  const related = relatedGames(slug);
  const backClass = "inline-flex min-h-10 items-center gap-2 rounded-control text-sm font-medium text-primary hover:underline focus-visible:ring-2 focus-visible:ring-primary";

  return (
    <>
      <PlayTracker slug={slug} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "VideoGame",
          name: title,
          description,
          url: buildAbsoluteUrl(`/${locale}${path}`),
          genre,
          gamePlatform: "Web browser",
          applicationCategory: "Game",
          operatingSystem: "Any",
          author: { "@type": "Person", name: "Shanverse" },
        }}
      />

      <div className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border bg-background/90 px-4 backdrop-blur-md md:hidden">
        <Link href={ROUTES.GAMES} className={backClass}>
          <ArrowLeft aria-hidden="true" className="size-4" /> {t("games.back")}
        </Link>
        <GameRulesSheet steps={steps} savedNote={savedNote} extra={rulesExtra} />
      </div>

      <PageContainer rhythm="game">
        <div className="hidden md:block">
          <Breadcrumb
            items={[
              { label: t("common.home"), href: ROUTES.HOME },
              { label: t("common.games"), href: ROUTES.GAMES },
              { label: title },
            ]}
          />
        </div>

        {/* Tablet: the game, then "how to play" below it. From 1024px: the game on the left,
            "how to play" in a sticky column on the right. Phones read the rules in a sheet. */}
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-10 xl:grid-cols-[minmax(0,1fr)_22rem]">
          <section aria-labelledby="game-title" className="min-w-0 space-y-5 sm:space-y-6">
            <header className="space-y-3">
              {group ? (
                <span className="inline-block rounded-full border border-border bg-surface-elevated px-3 py-1 text-xs font-semibold text-foreground-secondary">
                  {t(group.labelKey)}
                </span>
              ) : null}
              <h1 id="game-title" className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
              <p className="max-w-2xl text-sm text-foreground-secondary sm:text-base">{intro}</p>
              {game ? (
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                  {game.tianwu ? <TianwuOpponent /> : null}
                  <GameControls game={game} />
                </div>
              ) : null}
            </header>
            {/* The game sits in one fixed frame so switching phases (setup, play, result) doesn't move the page around. */}
            <div className="flex min-w-0 flex-col rounded-panel border border-border bg-surface p-3 sm:p-5 lg:min-h-[46rem]">
              {children}
            </div>
          </section>

          <aside aria-labelledby="game-how-to-play" className="hidden gap-5 md:grid md:grid-cols-[minmax(0,1fr)_16rem] lg:sticky lg:top-24 lg:grid-cols-1">
            <div className="@container flex min-h-0 flex-col overflow-hidden rounded-card border border-border bg-surface">
              <h2 id="game-how-to-play" className="border-b border-border px-5 py-4 font-semibold">{t("games.howToPlay")}</h2>
              {/* Long rules scroll inside the box instead of stretching the column. */}
              <AutoHideScrollArea orientation="vertical" hideDelay={1600} viewportClassName="max-h-[28rem] px-5 pb-5 lg:max-h-[calc(100vh-15rem)]">
              <ol className="mt-4 space-y-3 text-sm leading-relaxed text-foreground-secondary">
                {steps.map((step, index) => (
                  <li key={index} className="flex gap-3">
                    <span aria-hidden="true" className="flex size-6 shrink-0 items-center justify-center rounded-full bg-play/15 text-xs font-bold text-play">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
              {rulesExtra}
              </AutoHideScrollArea>
            </div>
            <p className="flex h-fit gap-2 rounded-card border border-border bg-surface p-4 text-xs leading-relaxed text-muted">
              <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
              {savedNote}
            </p>
          </aside>
        </div>

        {group && related.length ? (
          <section aria-labelledby="game-related" className="space-y-6 border-t border-border pt-10">
            <SectionHeader
              titleId="game-related"
              eyebrow={t("games.relatedEyebrow")}
              title={t(group.relatedKey)}
              description={related.every((game) => game.tianwu) ? t("games.relatedTianwuDescription") : t("games.relatedDescription")}
              tone="play"
              link={{ href: `${ROUTES.GAMES}?category=${group.id}`, label: t(group.allKey) }}
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((entry) => <GameCard key={entry.slug} game={entry} />)}
            </div>
          </section>
        ) : null}
      </PageContainer>
    </>
  );
}
