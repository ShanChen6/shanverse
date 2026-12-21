"use client";

import Link from "next/link";
import * as React from "react";
import type { ComponentProps } from "react";
import { useI18n } from "@/i18n/client";
import { localizeHref } from "@/i18n/config";

/**
 * Prefetches a page once the visitor points at, touches or focuses its link, instead of every link
 * that scrolls into view: list pages show dozens of links and each prefetch costs Vercel transfer.
 * Pass `prefetch` to choose the behaviour for one link.
 */
export function LocalizedLink({ href, prefetch, onMouseEnter, onTouchStart, onFocus, ...props }: ComponentProps<typeof Link>) {
  const { locale } = useI18n();
  const [intent, setIntent] = React.useState(false);
  const localizedHref = typeof href === "string" ? localizeHref(href, locale) : href;
  return (
    <Link
      {...props}
      href={localizedHref}
      prefetch={prefetch !== undefined ? prefetch : intent ? null : false}
      onMouseEnter={(event) => {
        setIntent(true);
        onMouseEnter?.(event);
      }}
      onTouchStart={(event) => {
        setIntent(true);
        onTouchStart?.(event);
      }}
      onFocus={(event) => {
        setIntent(true);
        onFocus?.(event);
      }}
    />
  );
}
