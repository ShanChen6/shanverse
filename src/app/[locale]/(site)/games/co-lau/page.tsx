import * as React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { ArrowLeft, ExternalLink, Flame, Landmark, Repeat2, Zap } from "lucide-react";

import { createTableOfContents, type TableOfContentsItem } from "@/components/common/notion/table-of-contents";
import { LocalizedLink as Link } from "@/components/i18n/LocalizedLink";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildAbsoluteUrl, buildPageMetadata } from "@/config/seo.config";
import { ROUTES } from "@/constants/routes";
import { GROUPS, mainGroupOf } from "@/features/games/categories";
import { GameCard, GameControls } from "@/features/games/components/GameCard";
import { GameThumbnail } from "@/features/games/components/GameThumbnail";
import { PlayTracker } from "@/features/games/components/PlayTracker";
import { parseBaseUrl } from "@/features/games/co-lau/embed";
import { getGamePage } from "@/features/games/game-page-data";
import { GAMES, relatedGames } from "@/features/games/games.config";
import { ArticleTableOfContents } from "@/features/blog/components/ArticleTableOfContents";
import { CaseStudyView } from "@/features/projects/components/CaseStudyView";
import { caseStudyTocBlocks, splitCaseStudy } from "@/features/projects/case-study";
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

/**
 * Landing page for Cờ Lau, a game that runs on its own website. Laid out like a
 * project page: split hero, then the body with a left rail and a table of
 * contents. The copy and pictures come from the Notion Games database; without
 * it the page uses its built-in copy.
 */
export default async function CoLauPage() {
  const { locale, t } = await getTranslator();
  const game = GAMES.find((entry) => entry.slug === "co-lau")!;
  const notion = await getGamePage("co-lau");
  const title = notion?.title || t("games.coLauTitle");
  const description = notion?.description || t("games.clLanding");
  const playUrl = notion?.playUrl || PLAY_URL;
  const strategy = GROUPS.find((group) => group.id === "strategy")!;
  const related = relatedGames("co-lau", 6).filter((entry) => !entry.ownSite).slice(0, 3);
  const contentLocale = locale === "en" ? "en" : "vi";

  const caseStudy = notion ? splitCaseStudy(notion.contentBlocks) : null;
  const notionToc = caseStudy ? createTableOfContents(caseStudyTocBlocks(caseStudy)) : null;
  const fallbackToc: TableOfContentsItem[] = [
    { id: "overview", text: t("games.clOverview"), level: 2 },
    { id: "highlights", text: t("games.highlightsTitle"), level: 2 },
    { id: "how-to-play", text: t("games.howToPlay"), level: 2 },
  ];
  const toc = notionToc?.items ?? fallbackToc;

  const playButton = (size: "lg" | "sm") => (
    <a
      href={playUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={
        size === "lg"
          ? "inline-flex min-h-12 items-center gap-2 rounded-full bg-play px-6 text-base font-semibold text-play-foreground transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-play focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          : "inline-flex min-h-10 items-center gap-2 rounded-full bg-play px-4 text-sm font-semibold text-play-foreground transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-play"
      }
    >
      {t("games.play")} <ExternalLink aria-hidden="true" className="size-4" />
    </a>
  );

  return (
    <PageContainer className="space-y-10">
      <PlayTracker slug="co-lau" />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "VideoGame",
          name: title,
          description: t("metadata.coLauDescription"),
          url: buildAbsoluteUrl(`/${locale}${PATH}`),
          sameAs: playUrl,
          genre: "Puzzle",
          gamePlatform: "Web browser",
          applicationCategory: "Game",
          operatingSystem: "Any",
          author: { "@type": "Person", name: "Shanverse" },
        }}
      />

      <div className="grid items-center gap-8 min-[90rem]:grid-cols-2 min-[90rem]:gap-12">
        <header className="min-w-0 space-y-5">
          <Breadcrumb items={[{ label: t("common.home"), href: ROUTES.HOME }, { label: t("common.games"), href: ROUTES.GAMES }, { label: title }]} />
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full border border-border bg-surface-elevated px-3 py-1 text-xs font-semibold text-foreground-secondary">
              {t(GROUPS.find((entry) => entry.id === mainGroupOf(game))!.labelKey)}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold text-foreground-secondary">
              <ExternalLink aria-hidden="true" className="size-3" /> {t("games.ownSite")}
            </span>
          </div>
          <h1 id="game-title" className="text-balance text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">{title}</h1>
          <p lang={notion ? "vi" : undefined} className="max-w-2xl text-pretty text-lg leading-8 text-foreground-secondary">{description}</p>
          <GameControls game={game} />
          <div className="space-y-2 pt-1">
            {playButton("lg")}
            <p className="text-xs text-muted">{t("games.ownSiteNote", { title })}</p>
          </div>
        </header>
        <figure className="relative aspect-video overflow-hidden rounded-panel border border-border bg-surface">
          {notion?.coverImage ? (
            <Image src={notion.coverImage} alt={t("games.clCoverAlt")} fill priority unoptimized sizes="(min-width: 1440px) 760px, 100vw" className="object-cover" />
          ) : (
            <>
              <GameThumbnail slug="co-lau" priority sizes="(min-width: 1440px) 760px, 100vw" />
              <span className="sr-only">{t("games.clCoverAlt")}</span>
            </>
          )}
        </figure>
      </div>

      <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,720px)_280px] lg:justify-between lg:gap-[clamp(2rem,5vw,4.5rem)] min-[90rem]:grid-cols-[200px_minmax(0,720px)_280px]">
        <aside aria-label={title} className="sticky top-24 hidden flex-col items-start gap-5 self-start text-sm min-[90rem]:flex">
          <Link href={ROUTES.GAMES} className="tap-area inline-flex items-center gap-1.5 rounded-control font-semibold text-play focus-visible:ring-2 focus-visible:ring-primary">
            <ArrowLeft aria-hidden="true" className="size-4" />
            {t("games.back")}
          </Link>
          <div className="w-full border-t border-border pt-5">{playButton("sm")}</div>
        </aside>

        <main data-blog-content lang={notion ? "vi" : undefined} className="min-w-0">
          {caseStudy && notionToc ? (
            <CaseStudyView study={caseStudy} headingIds={notionToc.headingIds} title={title} locale={contentLocale} />
          ) : (
            <FallbackContent t={t} />
          )}
        </main>

        {toc.length >= 2 ? <ArticleTableOfContents items={toc} label={t("blog.onThisPage")} mobileLabel={t("blog.toc")} /> : null}
      </div>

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

/** Built-in copy, used until the game has a published row in the Notion Games database. */
function FallbackContent({ t }: { t: Awaited<ReturnType<typeof getTranslator>>["t"] }) {
  const highlights = [
    { Icon: Flame, title: t("games.clHlElements"), text: t("games.clHlElementsText") },
    { Icon: Repeat2, title: t("games.clHlTurns"), text: t("games.clHlTurnsText") },
    { Icon: Zap, title: t("games.clHlSkills"), text: t("games.clHlSkillsText") },
    { Icon: Landmark, title: t("games.clHlWarlords"), text: t("games.clHlWarlordsText") },
  ];
  const steps = [t("games.clHowMatch"), t("games.clHowTurn"), t("games.clHowSkills"), t("games.clHowWin")];
  const heading = "scroll-mt-28 text-2xl font-semibold tracking-tight";
  return (
    <div className="space-y-10">
      <section className="space-y-4">
        <h2 id="overview" className={heading}>{t("games.clOverview")}</h2>
        <p className="leading-8 text-foreground-secondary">{t("games.clLanding")}</p>
      </section>
      <section className="space-y-5 border-t border-border pt-10">
        <h2 id="highlights" className={heading}>{t("games.highlightsTitle")}</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {highlights.map(({ Icon, title, text }) => (
            <li key={title} className="flex items-start gap-3 rounded-card border border-border bg-surface px-4 py-3.5">
              <span aria-hidden="true" className="grid size-[34px] shrink-0 place-items-center rounded-control bg-surface-elevated text-play"><Icon className="size-[18px]" /></span>
              <div className="min-w-0">
                <strong className="block font-semibold leading-snug">{title}</strong>
                <p className="mt-1 text-[0.90625rem] leading-6 text-foreground-secondary">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section className="space-y-4 border-t border-border pt-10">
        <h2 id="how-to-play" className={heading}>{t("games.howToPlay")}</h2>
        <ol className="grid gap-3 leading-7 text-foreground-secondary">
          {steps.map((step, index) => (
            <li key={index} className="flex gap-3">
              <span aria-hidden="true" className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-play/15 text-xs font-bold text-play">{index + 1}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
