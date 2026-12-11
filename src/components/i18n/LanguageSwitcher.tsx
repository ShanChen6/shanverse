"use client";

import * as React from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { isEnabledLocale, localeCookie, locales, localizeHref } from "@/i18n/config";
import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/cn";

type Locale = (typeof locales)[number];

const LANGUAGES: Record<Locale, { name: string; flag: string }> = {
  en: { name: "English", flag: "/flag/en.svg" },
  vi: { name: "Tiếng Việt", flag: "/flag/vn.svg" },
};

/** Round flag button that opens a menu of languages; ones not ready yet are listed but disabled. */
export function LanguageSwitcher() {
  const pathname = usePathname();
  const router = useRouter();
  const { locale, t } = useI18n();
  const [isPending, startTransition] = React.useTransition();
  const current = LANGUAGES[locale as Locale] ?? LANGUAGES.en;

  function switchLocale(nextLocale: Locale) {
    if (nextLocale === locale || isPending || !isEnabledLocale(nextLocale)) return;
    // Read the query at click time: useSearchParams would stop the header from rendering statically.
    const target = localizeHref(`${pathname}${window.location.search}`, nextLocale);
    // Remembered so a URL without a language opens in the chosen one.
    document.cookie = `${localeCookie}=${nextLocale}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
    startTransition(() => router.replace(target, { scroll: false }));
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`${t("navigation.language")}: ${current.name}`}
        className="inline-flex size-10 items-center justify-center rounded-full transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <Image src={current.flag} alt="" width={22} height={22} className="size-[22px] rounded-full" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-48">
        {locales.map((nextLocale) => {
          const unavailable = !isEnabledLocale(nextLocale);
          const selected = locale === nextLocale;
          return (
            <DropdownMenuItem
              key={nextLocale}
              lang={nextLocale}
              disabled={unavailable || isPending}
              onSelect={() => switchLocale(nextLocale)}
              className={cn("gap-2.5", unavailable && "opacity-50")}
            >
              <Image src={LANGUAGES[nextLocale].flag} alt="" width={18} height={18} className="size-[18px] rounded-full" />
              <span className="flex-1">{LANGUAGES[nextLocale].name}</span>
              {unavailable ? <span className="text-xs text-muted">{t("navigation.languageUnavailable")}</span> : null}
              {selected ? <Check aria-hidden="true" className="size-4 text-primary" /> : null}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
