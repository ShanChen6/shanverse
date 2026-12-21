// Kept apart from the message data so client code can translate without bundling every locale's messages.
import type vi from "./messages/vi";
import type { ClientMessages } from "./client-messages";
import type { MessageKey, TranslationValues, WidenMessages } from "./messages/types";

export type Messages = WidenMessages<typeof vi>;
export type TranslationKey = MessageKey<typeof vi>;
export type Translate = (key: TranslationKey, values?: TranslationValues) => string;

export function translate(messagesValue: Partial<Messages> | ClientMessages, key: TranslationKey, values?: TranslationValues): string {
  const value = key.split(".").reduce<unknown>((current, segment) => {
    if (!current || typeof current !== "object") return undefined;
    return (current as Record<string, unknown>)[segment];
  }, messagesValue);
  if (typeof value !== "string" || !value) {
    if (process.env.NODE_ENV !== "production") {
      throw new Error(`Missing translation: ${key}`);
    }
    return "";
  }
  if (!values) return value;
  return value.replace(/\{([a-zA-Z][a-zA-Z0-9_]*)\}/gu, (placeholder, name: string) =>
    Object.prototype.hasOwnProperty.call(values, name) ? String(values[name]) : placeholder,
  );
}
