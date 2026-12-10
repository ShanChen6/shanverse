"use client";

import * as React from "react";
import { LocalizedLink as Link } from "@/components/i18n/LocalizedLink";
import { usePathname } from "next/navigation";

import { isActiveRoute, NAVIGATION_ITEMS } from "@/constants/navigation";
import { cn } from "@/lib/cn";
import { useI18n } from "@/i18n/client";

export function DesktopNavigation() {
  const pathname = usePathname();
  const { t } = useI18n();

  return (
    <nav aria-label={t("navigation.primary")} className="hidden items-center gap-1 md:flex">
      {NAVIGATION_ITEMS.map((item) => {
        const active = isActiveRoute(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "rounded-control px-2.5 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-primary lg:px-3",
              // Active page: gradient on the text only. No underline, no pill.
              active ? "text-gradient-eyebrow font-bold" : "text-foreground-secondary hover:text-foreground",
            )}
          >
            {t(item.labelKey)}
          </Link>
        );
      })}
    </nav>
  );
}
