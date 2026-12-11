import en from "./messages/en";
import vi from "./messages/vi";
import type { Locale } from "./config";
import type { Messages } from "./translate";

export { translate } from "./translate";
export type { Messages, TranslationKey, Translate } from "./translate";

const messages = { vi, en } as const satisfies Record<Locale, Messages>;

export function getMessages(locale: Locale): Messages {
  return messages[locale];
}
