import "server-only";

import { locale as rootLocale } from "next/root-params";
import { defaultLocale, isLocale, type Locale } from "./config";
import { getMessages, translate, type Translate } from "./messages";

/**
 * The locale comes from the [locale] root segment, so reading it keeps pages static
 * (unlike headers(), which made every page render on demand).
 */
export async function getLocale(): Promise<Locale> {
  const value = await rootLocale();
  return isLocale(value) ? value : defaultLocale;
}

export async function getTranslator() {
  const locale = await getLocale();
  const localeMessages = getMessages(locale);
  const t: Translate = (key, values) => translate(localeMessages, key, values);
  return { locale, t };
}
