"use client";

import * as React from "react";
import { Suspense } from "react";
import { ArrowRight, Rss } from "lucide-react";
import { LocalizedLink as Link } from "@/components/i18n/LocalizedLink";

import { SocialIcon } from "@/components/common/icons/SocialIcon";
import { SITE_CONFIG } from "@/config/site.config";
import { NAVIGATION_ITEMS } from "@/constants/navigation";
import { ROUTES } from "@/constants/routes";
import type { SocialLabel } from "@/constants/social";
import { BrandLogo } from "./BrandLogo";
import { LanguageSwitcher } from "@/components/i18n/LanguageSwitcher";
import type { ClientTranslationKey } from "@/i18n/client-messages";
import { useI18n } from "@/i18n/client";
import { useRuntimeConfig } from "@/providers/RuntimeConfigProvider";

const linkClass =
  "tap-area rounded-sm text-sm text-foreground-secondary transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary";

/** Shan's circle social marks, drawn as CSS masks so one file works in light and dark. */
const CIRCLE_MARKS: Partial<Record<SocialLabel, string>> = {
  GitHub: "github",
  LinkedIn: "linkedin",
  Facebook: "facebook",
  TikTok: "tiktok",
  Instagram: "instagram",
  Discord: "discord",
  Twitter: "x",
};

const PLAY_LINKS: Array<{ slug: string; titleKey: ClientTranslationKey }> = [
  { slug: "bach-linh-ky", titleKey: "games.bachLinhKyTitle" },
  { slug: "co-lau", titleKey: "games.coLauTitle" },
  { slug: "go", titleKey: "games.goTitle" },
];

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-4 text-sm font-semibold text-foreground">{title}</h2>
      <ul className="flex flex-col items-start gap-3">{children}</ul>
    </div>
  );
}

export function Footer({ categories = [] }: { categories?: string[] }) {
  const { t } = useI18n();
  const { socialLinks, currentYear } = useRuntimeConfig();

  return (
    <footer className="dark relative bg-surface text-foreground">
      <span aria-hidden="true" className="bg-gradient-deep absolute inset-x-0 top-0 h-px" />
      <div className="mx-auto max-w-page px-page py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1.5fr]">
          <div className="space-y-4">
            <BrandLogo large />
            <p className="max-w-xs text-sm leading-relaxed text-foreground-secondary">{t("footer.tagline")}</p>
            <span className="inline-flex items-center gap-2 rounded-full border border-success/40 bg-success/10 px-3 py-1 text-xs font-medium text-success">
              <span aria-hidden="true" className="size-2 rounded-full bg-success" />
              {t("footer.availability")}
            </span>
          </div>

          <nav aria-label={t("footer.navigation")} className="hidden md:block">
            <Column title={t("footer.navigation")}>
              {NAVIGATION_ITEMS.map((item) => (
                <li key={item.href}><Link href={item.href} className={linkClass}>{t(item.labelKey)}</Link></li>
              ))}
            </Column>
          </nav>

          <Column title={t("footer.writing")}>
            {categories.length ? categories.map((name) => (
              <li key={name}><Link href={`${ROUTES.BLOG}?category=${encodeURIComponent(name)}`} className={linkClass}>{name}</Link></li>
            )) : <li><Link href={ROUTES.BLOG} className={linkClass}>{t("footer.allArticles")}</Link></li>}
            <li><a href="/rss.xml" className={linkClass}>{t("footer.rss")}</a></li>
          </Column>

          <Column title={t("footer.play")}>
            {PLAY_LINKS.map((game) => (
              <li key={game.slug}><Link href={ROUTES.GAME_DETAIL(game.slug)} className={linkClass}>{t(game.titleKey)}</Link></li>
            ))}
            <li><Link href={ROUTES.GAMES} className={linkClass}>{t("footer.allGames")}</Link></li>
          </Column>

          <div>
            <h2 className="mb-4 text-sm font-semibold text-foreground">{t("footer.connect")}</h2>
            <p className="text-sm leading-relaxed text-foreground-secondary">
              {t("footer.contactLine")}{" "}
              <Link href={ROUTES.CONTACT} className="group tap-area inline-flex items-center gap-1 rounded-sm font-medium text-work focus-visible:ring-2 focus-visible:ring-primary">
                {t("footer.sendMessage")}
                <ArrowRight aria-hidden="true" className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              {socialLinks.map(({ label, href }) => {
                const external = !href.startsWith("mailto:");
                const mark = label === "Email" ? undefined : CIRCLE_MARKS[label];
                return (
                  <a
                    key={label}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    aria-label={label}
                    className="group inline-flex size-11 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    {mark ? (
                      <span
                        aria-hidden="true"
                        className="size-8 bg-foreground-secondary transition-colors group-hover:bg-[image:var(--gradient-eyebrow)]"
                        style={{ mask: `url(/social/circle/${mark}.png) center / contain no-repeat`, WebkitMask: `url(/social/circle/${mark}.png) center / contain no-repeat` }}
                      />
                    ) : (
                      <SocialIcon label={label} className="size-6" />
                    )}
                  </a>
                );
              })}
              <a href="/rss.xml" aria-label={t("footer.rss")} className="inline-flex size-11 items-center justify-center rounded-full text-foreground-secondary hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary">
                <Rss aria-hidden="true" className="size-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} {SITE_CONFIG.name}. {t("footer.rights")}</p>
          <div className="flex items-center gap-4">
            {/* Phones only: the header has no room for the language switch. */}
            <div className="md:hidden"><Suspense fallback={null}><LanguageSwitcher /></Suspense></div>
            <p>{t("footer.builtWith")}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
