import * as React from "react";
import type { Metadata } from "next";
import { ExternalLink, Flame, Info, Landmark, Repeat2, Sparkles } from "lucide-react";

import { Breadcrumb } from "@/components/layout/breadcrumb";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildAbsoluteUrl, buildPageMetadata } from "@/config/seo.config";
import { ROUTES } from "@/constants/routes";
import { GROUPS, mainGroupOf } from "@/features/games/categories";
import { GameCard, GameControls, TianwuOpponent } from "@/features/games/components/GameCard";
import { GameThumbnail } from "@/features/games/components/GameThumbnail";
import { PlayTracker } from "@/features/games/components/PlayTracker";
import { parseBaseUrl } from "@/features/games/co-lau/embed";
import { GAMES, relatedGames } from "@/features/games/games.config";
import { getTranslator } from "@/i18n/server";

const PATH = ROUTES.GAME_DETAIL("co-lau");
// Cờ Lau is played on its own deployment (github.com/ShanChen6/Reed-Banner); this page only links out.
const PLAY_URL = (parseBaseUrl(process.env.NEXT_PUBLIC_CO_LAU_URL) ?? new URL("https://co-lau.vercel.app")).origin;

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getTranslator();
  return buildPageMetadata({
    locale,
    path: PATH,
    title: t("metadata.coLauTitle"),
    description: t("metadata.coLauDescription"),
    keywords: ["cờ lau", "co lau", "match-3", "loạn 12 sứ quân", "đinh bộ lĩnh", "ngũ hành", "Tianwu", "Shanverse"],
  });
}

/** Landing page for Cờ Lau, a game that runs on its own website. */
export default async function CoLauPage() {
  const { locale, t } = await getTranslator();
  const game = GAMES.find((entry) => entry.slug === "co-lau")!;
  const title = t("games.coLauTitle");
  const strategy = GROUPS.find((group) => group.id === "strategy")!;
  const related = relatedGames("co-lau", 6).filter((entry) => !entry.ownSite).slice(0, 3);
  const highlights = [
    { Icon: Sparkles, title: t("games.clHlElements"), text: t("games.clHlElementsText") },
    { Icon: Repeat2, title: t("games.clHlTurns"), text: t("games.clHlTurnsText") },
    { Icon: Flame, title: t("games.clHlSkills"), text: t("games.clHlSkillsText") },
    { Icon: Landmark, title: t("games.clHlWarlords"), text: t("games.clHlWarlordsText") },
  ];
  const steps = [t("games.clHowMatch"), t("games.clHowTurn"), t("games.clHowSkills"), t("games.clHowWin")];

  return (
    <PageContainer className="space-y-14">
      <PlayTracker slug="co-lau" />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "VideoGame",
          name: title,
          description: t("metadata.coLauDescription"),
          url: buildAbsoluteUrl(`/${locale}${PATH}`),
          sameAs: PLAY_URL,
          genre: "Puzzle",
          gamePlatform: "Web browser",
          applicationCategory: "Game",
          operatingSystem: "Any",
          author: { "@type": "Person", name: "Shanverse" },
        }}
      />

      <div className="space-y-6">
        <Breadcrumb items={[{ label: t("common.home"), href: ROUTES.HOME }, { label: t("common.games"), href: ROUTES.GAMES }, { label: title }]} />
        <section aria-labelledby="game-title" className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12">
          <div className="space-y-5">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full border border-border bg-surface-elevated px-3 py-1 text-xs font-semibold text-foreground-secondary">
                {t(GROUPS.find((entry) => entry.id === mainGroupOf(game))!.labelKey)}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold text-foreground-secondary">
                <ExternalLink aria-hidden="true" className="size-3" /> {t("games.ownSite")}
              </span>
            </div>
            <h1 id="game-title" className="text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
            <p className="max-w-xl text-base leading-relaxed text-foreground-secondary sm:text-lg">{t("games.clLanding")}</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <TianwuOpponent />
              <GameControls game={game} />
            </div>
            <div className="space-y-2 pt-1">
              <a
                href={PLAY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-play px-6 text-base font-semibold text-play-foreground transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-play focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                {t("games.play")} <ExternalLink aria-hidden="true" className="size-4" />
              </a>
              <p className="text-xs text-muted">{t("games.ownSiteNote", { title })}</p>
            </div>
          </div>
          <div className="relative aspect-video overflow-hidden rounded-panel border border-border bg-surface">
            <GameThumbnail slug="co-lau" priority sizes="(min-width: 1024px) 720px, 100vw" />
            <span className="sr-only">{t("games.clCoverAlt")}</span>
          </div>
        </section>
      </div>

      <section aria-labelledby="co-lau-highlights" className="space-y-6">
        <SectionHeader titleId="co-lau-highlights" eyebrow={t("games.highlightsEyebrow")} title={t("games.highlightsTitle")} description={t("games.highlightsDescription")} tone="play" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map(({ Icon, title: name, text }) => (
            <li key={name} className="space-y-2 rounded-card border border-border bg-surface p-5">
              <span aria-hidden="true" className="flex size-10 items-center justify-center rounded-control border border-play/30 bg-play/10 text-play"><Icon className="size-5" /></span>
              <p className="font-semibold">{name}</p>
              <p className="text-sm leading-6 text-foreground-secondary">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="game-how-to-play" className="grid gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div className="rounded-card border border-border bg-surface p-5 sm:p-6">
          <h2 id="game-how-to-play" className="text-lg font-semibold">{t("games.howToPlay")}</h2>
          <ol className="mt-4 grid gap-3 text-sm leading-relaxed text-foreground-secondary">
            {steps.map((step, index) => (
              <li key={index} className="flex gap-3">
                <span aria-hidden="true" className="flex size-6 shrink-0 items-center justify-center rounded-full bg-play/15 text-xs font-bold text-play">{index + 1}</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
        <p className="flex h-fit gap-2 rounded-card border border-border bg-surface p-4 text-xs leading-relaxed text-muted">
          <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          {t("games.clSavedNote")}
        </p>
      </section>

      {related.length ? (
        <section aria-labelledby="game-related" className="space-y-6 border-t border-border pt-10">
          <SectionHeader
            titleId="game-related"
            eyebrow={t("games.relatedEyebrow")}
            title={t(strategy.relatedKey)}
            description={t("games.relatedOwnSiteDescription")}
            tone="play"
            link={{ href: `${ROUTES.GAMES}?category=${strategy.id}`, label: t(strategy.allKey) }}
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{related.map((entry) => <GameCard key={entry.slug} game={entry} />)}</div>
        </section>
      ) : null}
    </PageContainer>
  );
}
