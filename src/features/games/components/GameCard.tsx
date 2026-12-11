import * as React from "react";
import { ArrowRight, ExternalLink, Hand, Keyboard, MousePointer2, Play } from "lucide-react";

import { LocalizedLink as Link } from "@/components/i18n/LocalizedLink";
import { TianwuBadge } from "@/components/mascot/Tianwu";
import { cn } from "@/lib/cn";
import { getTranslator } from "@/i18n/server";
import { GROUPS, mainGroupOf } from "../categories";
import type { GameEntry } from "../games.config";
import { GameThumbnail } from "./GameThumbnail";

const CONTROL_ICONS: Record<string, typeof Hand> = {
  "games.tagMouse": MousePointer2,
  "games.tagKeyboard": Keyboard,
  "games.tagTouch": Hand,
};

type Variant = "default" | "lead" | "side";

/** How a game is played, as icons with one spoken label. */
export async function GameControls({ game, className }: { game: GameEntry; className?: string }) {
  const { t } = await getTranslator();
  return (
    <span role="img" aria-label={`${t("games.controlsLabel")}: ${game.controlKeys.map((key) => t(key)).join(", ")}`} className={cn("inline-flex items-center gap-1.5 text-muted", className)}>
      {game.controlKeys.map((key) => {
        const Icon = CONTROL_ICONS[key] ?? Hand;
        return <Icon key={key} aria-hidden="true" className="size-4" />;
      })}
    </span>
  );
}

export async function TianwuOpponent() {
  const { t } = await getTranslator();
  return (
    <span className="inline-flex items-center gap-1.5 text-[0.8125rem] text-foreground-secondary">
      <TianwuBadge className="size-[18px]" /> {t("games.tianwuOpponent")}
    </span>
  );
}

/**
 * A game's card. "default" fills the grid, "lead" is the large Featured card
 * with a Play now button, "side" is a compact Featured card. The whole card
 * links to the game page (for own-site games, to its landing page).
 */
export async function GameCard({ game, variant = "default", priority }: { game: GameEntry; variant?: Variant; priority?: boolean }) {
  const { t } = await getTranslator();
  const title = t(game.titleKey);
  // The card pill names the broad group (as on the filter chips), not the detailed category.
  const category = t(GROUPS.find((group) => group.id === mainGroupOf(game))!.labelKey);
  const PlayIcon = game.ownSite ? ExternalLink : ArrowRight;
  const lead = variant === "lead";
  const side = variant === "side";
  const pill = "absolute top-3 rounded-full border border-white/20 bg-black/45 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm";

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-border bg-surface transition-colors hover:border-play/50 focus-within:ring-2 focus-within:ring-primary">
      <div
        data-card-media
        className={cn(
          "relative overflow-hidden border-b border-border bg-surface-elevated",
          // Featured cards: the image takes the height the text leaves, so the lead and the two side cards line up.
          lead ? "aspect-[2/1] lg:aspect-video" : side ? "aspect-video lg:aspect-auto lg:min-h-[140px] lg:flex-1" : "aspect-video",
        )}
      >
        <GameThumbnail slug={game.slug} priority={priority} sizes={lead ? "(min-width: 1024px) 900px, 100vw" : "(min-width: 1024px) 480px, (min-width: 640px) 50vw, 100vw"} />
        <span className={cn(pill, "left-3 max-w-[calc(100%-1.5rem)] truncate")}>{category}</span>
        {game.ownSite ? (
          <span className={cn(pill, "right-3 inline-flex items-center gap-1")}>
            <ExternalLink aria-hidden="true" className="size-3" /> {t("games.ownSite")}
          </span>
        ) : null}
      </div>
      <div className={cn("flex flex-col", lead ? "gap-2.5 px-[1.375rem] pb-[1.375rem] pt-5" : side ? "flex-none gap-1.5 px-[1.125rem] pb-4 pt-3.5" : "flex-1 gap-2 p-4")}>
        <h3 className={cn("font-semibold tracking-tight", lead ? "text-2xl sm:text-[1.625rem]" : "text-lg")}>
          <Link href={game.href} aria-label={t("games.playGame", { title })} className="outline-none after:absolute after:inset-0 after:content-['']">
            {title}
          </Link>
        </h3>
        {side ? null : <p className={cn("leading-relaxed text-foreground-secondary", lead ? "text-[0.9375rem]" : "line-clamp-2 flex-1 text-sm")}>{t(game.descriptionKey)}</p>}
        <div className={cn("flex flex-wrap items-center justify-between gap-3", !side && "mt-1")}>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {variant !== "default" && game.tianwu ? <TianwuOpponent /> : null}
            <GameControls game={game} />
          </div>
          {lead ? (
            <span aria-hidden="true" className="inline-flex min-h-10 items-center gap-2 rounded-full bg-play px-4 text-sm font-semibold text-play-foreground transition-opacity group-hover:opacity-90">
              {game.ownSite ? <ExternalLink className="size-4" /> : <Play className="size-4" />} {t("games.play")}
            </span>
          ) : (
            <span aria-hidden="true" className="inline-flex items-center gap-1 text-sm font-semibold text-play">
              {t("games.playShort")} <PlayIcon className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none" />
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
