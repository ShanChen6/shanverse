import { ROUTES } from "@/constants/routes";
import type { TranslationKey } from "@/i18n/messages";

import { groupsOf, mainGroupOf, type CategoryId } from "./categories";

// Games are code, not Notion content, so they are listed here.
// To add one: create src/features/games/<slug>/, a page under
// src/app/(site)/games/<slug>/, an entry below, and its sitemap path.
export type GameEntry = {
  slug: string;
  href: string;
  titleKey: TranslationKey;
  descriptionKey: TranslationKey;
  /** Main category: the section the game sits in on /games. */
  category: CategoryId;
  /** Other categories it also shows up under when one is picked, and as labels on its card. */
  extraCategories?: CategoryId[];
  /** How it is played: keyboard, mouse, touch. */
  controlKeys: TranslationKey[];
  /** One of "the big ones": shown in the Featured section of /games and on the home page (up to three). */
  featured?: boolean;
  /** Has Tianwu, the site's AI, as the opponent. */
  tianwu?: boolean;
  /** Played on its own website: Shanverse only has a landing page that links out. */
  ownSite?: boolean;
};

export const GAMES: GameEntry[] = [
  {
    slug: "nonogram",
    href: ROUTES.GAME_DETAIL("nonogram"),
    titleKey: "games.nonogramTitle",
    descriptionKey: "games.nonogramDescription",
    category: "puzzle-logic",
    controlKeys: ["games.tagMouse", "games.tagKeyboard", "games.tagTouch"],
  },
  {
    slug: "red-cliffs",
    href: ROUTES.GAME_DETAIL("red-cliffs"),
    titleKey: "games.redCliffsTitle",
    descriptionKey: "games.redCliffsDescription",
    category: "puzzle-logic",
    extraCategories: ["strategy-board"],
    controlKeys: ["games.tagMouse", "games.tagTouch"],
  },
  {
    slug: "sokoban",
    href: ROUTES.GAME_DETAIL("sokoban"),
    titleKey: "games.sokobanTitle",
    descriptionKey: "games.sokobanDescription",
    category: "puzzle-logic",
    controlKeys: ["games.tagKeyboard", "games.tagTouch"],
  },
  {
    slug: "hanoi",
    href: ROUTES.GAME_DETAIL("hanoi"),
    titleKey: "games.hanoiTitle",
    descriptionKey: "games.hanoiDescription",
    category: "puzzle-logic",
    extraCategories: ["math-brain"],
    controlKeys: ["games.tagMouse", "games.tagKeyboard", "games.tagTouch"],
  },
  {
    slug: "2048",
    href: ROUTES.GAME_DETAIL("2048"),
    titleKey: "games.game2048Title",
    descriptionKey: "games.game2048Description",
    category: "puzzle-logic",
    extraCategories: ["math-brain"],
    controlKeys: ["games.tagKeyboard", "games.tagTouch"],
  },
  {
    slug: "minesweeper",
    href: ROUTES.GAME_DETAIL("minesweeper"),
    titleKey: "games.minesweeperTitle",
    descriptionKey: "games.minesweeperDescription",
    category: "puzzle-logic",
    controlKeys: ["games.tagMouse", "games.tagTouch"],
  },
  {
    slug: "bach-linh-ky",
    tianwu: true,
    href: ROUTES.GAME_DETAIL("bach-linh-ky"),
    titleKey: "games.bachLinhKyTitle",
    descriptionKey: "games.bachLinhKyDescription",
    category: "strategy-board",
    controlKeys: ["games.tagMouse", "games.tagTouch"],
    featured: true,
  },
  {
    slug: "co-lau",
    tianwu: true,
    ownSite: true,
    href: ROUTES.GAME_DETAIL("co-lau"),
    titleKey: "games.coLauTitle",
    descriptionKey: "games.coLauDescription",
    category: "strategy-board",
    extraCategories: ["puzzle-logic"],
    controlKeys: ["games.tagMouse", "games.tagKeyboard", "games.tagTouch"],
    featured: true,
  },
  {
    slug: "go",
    tianwu: true,
    href: ROUTES.GAME_DETAIL("go"),
    titleKey: "games.goTitle",
    descriptionKey: "games.goDescription",
    category: "strategy-board",
    controlKeys: ["games.tagMouse", "games.tagTouch"],
    featured: true,
  },
  {
    slug: "snake",
    href: ROUTES.GAME_DETAIL("snake"),
    titleKey: "games.snakeTitle",
    descriptionKey: "games.snakeDescription",
    category: "arcade",
    extraCategories: ["action-reflex"],
    controlKeys: ["games.tagKeyboard", "games.tagTouch"],
  },
  {
    slug: "memory",
    href: ROUTES.GAME_DETAIL("memory"),
    titleKey: "games.memoryTitle",
    descriptionKey: "games.memoryDescription",
    category: "memory",
    extraCategories: ["developer"],
    controlKeys: ["games.tagTouch", "games.tagMouse"],
  },
  {
    slug: "word-guess",
    href: ROUTES.GAME_DETAIL("word-guess"),
    titleKey: "games.wordGuessTitle",
    descriptionKey: "games.wordGuessDescription",
    category: "word-language",
    extraCategories: ["quiz-trivia"],
    controlKeys: ["games.tagKeyboard", "games.tagTouch"],
  },
  {
    slug: "typing",
    href: ROUTES.GAME_DETAIL("typing"),
    titleKey: "games.typingTitle",
    descriptionKey: "games.typingDescription",
    category: "typing-speed",
    extraCategories: ["developer"],
    controlKeys: ["games.tagKeyboard"],
  },
];

/** Games in the same main group, for the "more games" row on a game page. */
export function relatedGames(slug: string, limit = 3): GameEntry[] {
  const game = GAMES.find((entry) => entry.slug === slug);
  if (!game) return [];
  const group = mainGroupOf(game);
  const others = GAMES.filter((entry) => entry.slug !== slug);
  // Same main group first, then games that only list the group as an extra, then the rest.
  const rank = (entry: GameEntry) => (mainGroupOf(entry) === group ? 0 : groupsOf(entry).includes(group) ? 1 : 2);
  return [...others].sort((a, b) => rank(a) - rank(b)).slice(0, limit);
}

/** Games for the home page: the featured ones, topped up from the list. */
export function homeGames(limit = 3): GameEntry[] {
  const featured = GAMES.filter((game) => game.featured);
  const rest = GAMES.filter((game) => !game.featured);
  return [...featured, ...rest].slice(0, limit);
}
