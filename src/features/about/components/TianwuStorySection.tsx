import * as React from "react";
import { LocalizedLink as Link } from "@/components/i18n/LocalizedLink";
import { ArrowRight, Download } from "lucide-react";

import { SectionHeader } from "@/components/layout/SectionHeader";
import { Tianwu } from "@/components/mascot/Tianwu";
import { TIANWU_STICKERS } from "@/components/mascot/stickers";
import { ROUTES } from "@/constants/routes";
import { getTranslator } from "@/i18n/server";

/** My story on the left, Tianwu's card on the right, and the sticker downloads folded away below. */
export async function TianwuStorySection() {
  const { t } = await getTranslator();
  return (
    <section aria-labelledby="story-heading" className="space-y-6">
      <SectionHeader titleId="story-heading" eyebrow={t("about.storyEyebrow")} title={t("about.storyTitle")} description={t("about.storyDescription")} tone="write" />
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-10">
        <div className="max-w-3xl space-y-4 leading-8 text-foreground-secondary">
          <p>{t("about.story.first")}</p>
          <p>{t("about.story.second")}</p>
          <p>{t("about.story.third")}</p>
        </div>
        <aside aria-labelledby="tianwu-heading" className="space-y-4 rounded-card border border-border bg-surface p-5">
          <div className="tw-sky mx-auto w-32 rounded-card p-3">
            <Tianwu pose="wave" className="tw-sway relative h-auto w-full" title={t("mascot.artWaving")} />
          </div>
          <h3 id="tianwu-heading" className="text-lg font-semibold">{t("mascot.storyTitle")}</h3>
          <p className="text-sm leading-6 text-foreground-secondary">{t("mascot.storyFirst")}</p>
          <details className="group text-sm leading-6 text-foreground-secondary">
            <summary className="inline-flex min-h-10 cursor-pointer items-center rounded-sm font-semibold text-write hover:underline focus-visible:ring-2 focus-visible:ring-primary">{t("mascot.storyMore")}</summary>
            <div className="mt-2 space-y-3">
              <p>{t("mascot.storySecond")}</p>
              <p>{t("mascot.storyThird")}</p>
            </div>
          </details>
          <blockquote className="relative pl-4 font-semibold text-foreground">
            <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 rounded-full bg-gradient-deep" />
            {t("mascot.storyMotto")}
          </blockquote>
          <Link href={ROUTES.GAME_DETAIL("sokoban")} className="group inline-flex items-center gap-1 text-sm font-semibold text-play focus-visible:ring-2 focus-visible:ring-primary">
            {t("mascot.storyPlay")} <ArrowRight aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </aside>
      </div>

      <details className="group/stickers rounded-card border border-border bg-surface p-4 sm:p-5">
        <summary id="tianwu-stickers-heading" className="flex min-h-10 cursor-pointer items-center justify-between gap-3 font-semibold tracking-tight focus-visible:ring-2 focus-visible:ring-primary">{t("mascot.stickersTitle")}</summary>
        <div className="mt-4 space-y-4">
          <p className="text-sm text-foreground-secondary">{t("mascot.stickersDescription")}</p>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {TIANWU_STICKERS.map((sticker) => {
              const name = t(sticker.labelKey);
              return (
                <li key={sticker.id}>
                  <a
                    href={sticker.href}
                    download
                    aria-label={t("mascot.stickerDownload", { name })}
                    className="group flex h-full flex-col items-center gap-3 rounded-card border border-border bg-surface-elevated p-4 text-sm font-medium transition-colors hover:border-write/50 focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <img src={sticker.href} alt="" loading="lazy" className="h-24 w-full object-contain" />
                    <span className="inline-flex items-center gap-1.5 text-foreground-secondary group-hover:text-write">
                      <Download aria-hidden="true" className="size-4" /> {name}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </details>
    </section>
  );
}
