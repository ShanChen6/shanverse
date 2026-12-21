import type { Messages, TranslationKey } from "./translate";
import type { TranslationValues } from "./messages/types";

/**
 * Every page ships the messages in the root layout, so that set leaves out what only the server
 * renders (metadata, about) and the game texts, which game pages add with GameMessagesProvider.
 */
const SHARED_GAME_KEYS = ["back", "bachLinhKyTitle", "coLauTitle", "goTitle"] as const satisfies readonly (keyof Messages["games"])[];

type SharedGameKey = (typeof SHARED_GAME_KEYS)[number];

export type ClientMessages = Omit<Messages, "metadata" | "about" | "games"> & {
  readonly games: Pick<Messages["games"], SharedGameKey>;
};
/** Keys useI18n() can read. A key outside this set is a type error rather than an empty label. */
export type ClientTranslationKey =
  | Exclude<TranslationKey, `metadata.${string}` | `about.${string}` | `games.${string}`>
  | `games.${SharedGameKey}`;
export type ClientTranslate = (key: ClientTranslationKey, values?: TranslationValues) => string;

export function pickClientMessages(messages: Messages): ClientMessages {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- dropped on purpose
  const { metadata, about, games, ...shared } = messages;
  return {
    ...shared,
    games: Object.fromEntries(SHARED_GAME_KEYS.map((key) => [key, games[key]])) as ClientMessages["games"],
  };
}
