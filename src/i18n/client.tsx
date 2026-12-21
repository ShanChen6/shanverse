"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { getPathnameLocale, type Locale } from "./config";
import type { ClientMessages, ClientTranslate } from "./client-messages";
import type { Messages, Translate } from "./translate";
import { translate } from "./translate";

const I18nContext = React.createContext<{
  locale: Locale;
  messages: ClientMessages;
} | null>(null);

const GameMessagesContext = React.createContext<Messages["games"] | null>(null);

export function I18nProvider({
  locale,
  messages,
  children,
}: {
  locale: Locale;
  messages: ClientMessages;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  // The [locale] root layout re-renders on a language switch and passes the new messages, so only
  // the current locale's messages reach the browser.
  const activeLocale = getPathnameLocale(pathname) ?? locale;
  const activeMessages = messages;

  React.useEffect(() => {
    document.documentElement.lang = activeLocale;
  }, [activeLocale]);

  return (
    <I18nContext.Provider value={{ locale: activeLocale, messages: activeMessages }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = React.useContext(I18nContext);
  if (!context) throw new Error("useI18n must be used inside I18nProvider");
  const t = React.useCallback<ClientTranslate>(
    (key, values) => translate(context.messages, key, values),
    [context.messages],
  );
  return {
    locale: context.locale,
    t,
  };
}

/** Adds the full game texts for the pages where a game is played. */
export function GameMessagesProvider({ messages, children }: { messages: Messages["games"]; children: React.ReactNode }) {
  return <GameMessagesContext.Provider value={messages}>{children}</GameMessagesContext.Provider>;
}

/** Like useI18n(), plus every `games.*` text. Only works inside GameMessagesProvider. */
export function useGameI18n() {
  const context = React.useContext(I18nContext);
  const games = React.useContext(GameMessagesContext);
  if (!context || !games) throw new Error("useGameI18n must be used inside GameMessagesProvider");
  const messages = React.useMemo(() => ({ ...context.messages, games }), [context.messages, games]);
  const t = React.useCallback<Translate>((key, values) => translate(messages, key, values), [messages]);
  return { locale: context.locale, t };
}
