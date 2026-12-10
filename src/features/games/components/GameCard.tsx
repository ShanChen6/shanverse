import * as React from "react";
import { ArrowRight, Bot, ExternalLink, Hand, Keyboard, MousePointer2 } from "lucide-react";

import { LocalizedLink as Link } from "@/components/i18n/LocalizedLink";
import { cn } from "@/lib/cn";
import { getTranslator } from "@/i18n/server";
import { CATEGORIES } from "../categories";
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
    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-play">
      <Bot aria-hidden="true" className="size-4" /> {t("games.tianwuOpponent")}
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
  const category = t(CATEGORIES.find((entry) => entry.id === game.category)!.labelKey);
  const PlayIcon = game.ownSite ? ExternalLink : ArrowRight;
  const lead = variant === "lead";
  const pill = "rounded-full border px-2.5 py-1 text-xs font-semibold";
  // On the image for grid and lead cards; above the title on the narrow side cards.
  const Pills = ({ inline = false }: { inline?: boolean }) => (
    <>
      <span className={cn(pill, inline ? "border-play/30 bg-play/10 text-play" : "absolute left-3 top-3 border-white/20 bg-black/45 text-white backdrop-blur-sm")}>{category}</span>
      {game.ownSite ? (
        <span className={cn(pill, "inline-flex items-center gap-1", inline ? "border-border bg-surface-elevated text-foreground-secondary" : "absolute right-3 top-3 border-white/20 bg-black/45 text-white backdrop-blur-sm")}>
          <ExternalLink aria-hidden="true" className="size-3" /> {t("games.ownSite")}
        </span>
      ) : null}
    </>
  );

  return (
    <article
      className={cn(
        "group relative flex h-full overflow-hidden rounded-card border border-border bg-surface transition-colors hover:border-play/50 focus-within:ring-2 focus-within:ring-primary",
        variant === "side" ? "flex-col sm:flex-row lg:flex-col xl:flex-row" : "flex-col",
      )}
    >
      <div
        data-card-media
        className={cn(
          "relative overflow-hidden border-border bg-surface-elevated",
          variant === "side" ? "aspect-video border-b sm:aspect-auto sm:w-2/5 sm:shrink-0 sm:border-b-0 sm:border-r lg:aspect-video lg:w-auto lg:border-b lg:border-r-0 xl:aspect-auto xl:w-2/5 xl:border-b-0 xl:border-r" : "aspect-video border-b",
        )}
      >
        <GameThumbnail slug={game.slug} priority={priority} sizes={lead ? "(min-width: 1024px) 720px, 100vw" : "(min-width: 1024px) 480px, (min-width: 640px) 50vw, 100vw"} />
        {variant !== "side" ? <Pills /> : null}
      </div>
      <div className={cn("flex flex-1 flex-col gap-2", lead ? "p-5 sm:p-6" : "p-4")}>
        {variant === "side" ? <div className="flex flex-wrap gap-2"><Pills inline /></div> : null}
        <h3 className={cn("font-semibold tracking-tight", lead ? "text-2xl" : "text-lg")}>
          <Link href={game.href} aria-label={t("games.playGame", { title })} className="outline-none after:absolute after:inset-0 after:content-['']">
            {title}
          </Link>
        </h3>
        {variant !== "side" ? (
          <p className={cn("flex-1 leading-relaxed text-foreground-secondary", lead ? "text-base" : "line-clamp-2 text-sm")}>{t(game.descriptionKey)}</p>
        ) : <span className="flex-1" />}
        <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {variant !== "default" && game.tianwu ? <TianwuOpponent /> : null}
            <GameControls game={game} />
          </div>
          {lead ? (
            <span aria-hidden="true" className="inline-flex min-h-10 items-center gap-2 rounded-full bg-play px-4 text-sm font-semibold text-play-foreground transition-opacity group-hover:opacity-90">
              {t("games.play")} <PlayIcon className="size-4" />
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
