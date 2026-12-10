import type { TranslationKey } from "@/i18n/messages";

// Game categories, in the order they appear on /games. A category with no
// game is not shown, so new ones can be listed here before their first game.
export const CATEGORIES = [
  { id: "puzzle-logic", labelKey: "games.catPuzzleLogic" },
  { id: "strategy-board", labelKey: "games.catStrategyBoard" },
  { id: "arcade", labelKey: "games.catArcade" },
  { id: "action-reflex", labelKey: "games.catActionReflex" },
  { id: "memory", labelKey: "games.catMemory" },
  { id: "word-language", labelKey: "games.catWordLanguage" },
  { id: "typing-speed", labelKey: "games.catTypingSpeed" },
  { id: "quiz-trivia", labelKey: "games.catQuizTrivia" },
  { id: "math-brain", labelKey: "games.catMathBrain" },
  { id: "card", labelKey: "games.catCard" },
  { id: "developer", labelKey: "games.catDeveloper" },
] as const satisfies readonly { id: string; labelKey: TranslationKey }[];

export type CategoryId = (typeof CATEGORIES)[number]["id"];

export const isCategoryId = (value: unknown): value is CategoryId =>
  typeof value === "string" && CATEGORIES.some((category) => category.id === value);

type Categorized = { category: CategoryId; extraCategories?: readonly CategoryId[] };

/** Every category a game belongs to, its main one first. */
export const categoriesOf = (game: Categorized): CategoryId[] => [game.category, ...(game.extraCategories ?? [])];

/** Categories that have at least one game (main or extra), in display order. */
export function usedCategories(games: readonly Categorized[]): (typeof CATEGORIES)[number][] {
  const used = new Set(games.flatMap(categoriesOf));
  return CATEGORIES.filter((category) => used.has(category.id));
}

// The filter chips on /games: four broad groups, so no chip holds a single game.
// The detailed category still labels each card.
export const GROUPS = [
  { id: "strategy", labelKey: "games.groupStrategy", relatedKey: "games.relatedStrategy", allKey: "games.allStrategy" },
  { id: "puzzle", labelKey: "games.groupPuzzle", relatedKey: "games.relatedPuzzle", allKey: "games.allPuzzle" },
  { id: "arcade", labelKey: "games.groupArcade", relatedKey: "games.relatedArcade", allKey: "games.allArcade" },
  { id: "words", labelKey: "games.groupWords", relatedKey: "games.relatedWords", allKey: "games.allWords" },
] as const satisfies readonly { id: string; labelKey: TranslationKey; relatedKey: TranslationKey; allKey: TranslationKey }[];

export type GroupId = (typeof GROUPS)[number]["id"];

const GROUP_OF: Record<CategoryId, GroupId> = {
  "strategy-board": "strategy",
  card: "strategy",
  "puzzle-logic": "puzzle",
  "math-brain": "puzzle",
  memory: "puzzle",
  developer: "puzzle",
  arcade: "arcade",
  "action-reflex": "arcade",
  "word-language": "words",
  "typing-speed": "words",
  "quiz-trivia": "words",
};

export const isGroupId = (value: unknown): value is GroupId =>
  typeof value === "string" && GROUPS.some((group) => group.id === value);

/** The group of a game's main category: its "home" group, used for related games. */
export const mainGroupOf = (game: Categorized): GroupId => GROUP_OF[game.category];

/** Every group a game shows up under when a chip is picked (from its main and extra categories). */
export const groupsOf = (game: Categorized): GroupId[] => [...new Set(categoriesOf(game).map((id) => GROUP_OF[id]))];

/** Reads ?category=: a group id, or an old detailed category id mapped to its group. */
export function groupFromParam(value: string | null): GroupId | null {
  if (isGroupId(value)) return value;
  if (isCategoryId(value)) return GROUP_OF[value];
  return null;
}
