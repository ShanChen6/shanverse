import * as React from "react";

import { GameMessagesProvider } from "@/i18n/client";
import { getMessages } from "@/i18n/messages";
import { getLocale } from "@/i18n/server";

/** Games played on this site need the full game texts in the browser; other pages don't load them. */
export default async function PlayLayout({ children }: { children: React.ReactNode }) {
  const { games } = getMessages(await getLocale());
  return <GameMessagesProvider messages={games}>{children}</GameMessagesProvider>;
}
