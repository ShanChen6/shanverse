"use client";

import * as React from "react";
import Image from "next/image";
import { LocalizedLink as Link } from "@/components/i18n/LocalizedLink";

import { SITE_CONFIG } from "@/config/site.config";
import { ROUTES } from "@/constants/routes";
import { cn } from "@/lib/cn";
import { useI18n } from "@/i18n/client";

export function BrandLogo({
  compact = false,
  priority = false,
  large = false,
  className,
}: {
  compact?: boolean;
  priority?: boolean;
  large?: boolean;
  className?: string;
}) {
  const { t } = useI18n();
  return (
    <Link
      href={ROUTES.HOME}
      aria-label={`${SITE_CONFIG.name} ${t("common.home")}`}
      className={cn(
        "inline-flex min-h-10 items-center gap-2.5 rounded-control text-foreground transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-primary",
        className,
      )}
    >
      {compact ? (
        <Image
          src={SITE_CONFIG.logo}
          alt=""
          width={36}
          height={36}
          sizes="36px"
          className="size-9 shrink-0 object-contain"
          priority={priority}
        />
      ) : (
        // Icon + live-text wordmark: crisp at any size, unlike the illustrated horizontal logo,
        // which is kept for large spots only (OG image, About, 404).
        <>
          <Image
            src={SITE_CONFIG.logo}
            alt=""
            width={large ? 44 : 32}
            height={large ? 44 : 32}
            sizes={large ? "44px" : "32px"}
            className={cn("shrink-0 object-contain", large ? "size-11" : "size-8")}
            priority={priority}
          />
          <span className={cn("font-bold tracking-tight", large ? "text-2xl" : "text-lg")}>
            Shan<span className="text-gradient">verse</span>
          </span>
        </>
      )}
    </Link>
  );
}
