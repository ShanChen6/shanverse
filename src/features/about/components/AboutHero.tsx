import * as React from "react";
import Image from "next/image";
import { BriefcaseBusiness, Clock, Download, MapPin, Send } from "lucide-react";

import { LocalTime } from "@/components/common/LocalTime";
import { SocialIcon } from "@/components/common/icons/SocialIcon";
import { LocalizedLink as Link } from "@/components/i18n/LocalizedLink";
import { getSocialLinks } from "@/config/social.config";
import { ROUTES } from "@/constants/routes";
import { getTranslator } from "@/i18n/server";
import { CV_PATH } from "../data/about.data";

/** Recruiter-first intro: who, availability, where and when, how to reach me, and a real photo. */
export async function AboutHero() {
  const { t } = await getTranslator();
  const socials = getSocialLinks().filter((link) => link.label === "GitHub" || link.label === "LinkedIn");
  const facts = [
    { Icon: BriefcaseBusiness, title: <>{t("about.factAvailability")}</>, note: t("about.factYears") },
    { Icon: MapPin, title: <>{t("about.factLocation")}</>, note: t("about.factRemote") },
    { Icon: Clock, title: <LocalTime />, note: t("about.factTime") },
  ];

  return (
    <section aria-labelledby="about-title" className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16 xl:grid-cols-[minmax(0,1fr)_24rem]">
      <div className="min-w-0 space-y-6">
        <div className="space-y-3">
          <p className="text-gradient-eyebrow w-max text-xs font-semibold uppercase tracking-[0.08em]">{t("about.heroEyebrow")}</p>
          <h1 id="about-title" className="text-balance text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">{t("about.heroTitle")}</h1>
          <p className="max-w-2xl text-pretty text-lg leading-8 text-foreground-secondary">{t("about.heroDescription")}</p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-3">
          {facts.map(({ Icon, title, note }, index) => (
            <li key={index} className="flex gap-3 rounded-card border border-border bg-surface p-4">
              <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-work" />
              <span className="min-w-0 space-y-0.5">
                <span className="block text-sm font-semibold text-foreground">{title}</span>
                <span className="block text-xs text-muted">{note}</span>
              </span>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-center gap-3">
          <Link href={ROUTES.CONTACT} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-gradient-active px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
            <Send aria-hidden="true" className="size-4" /> {t("about.sendMessage")}
          </Link>
          {CV_PATH ? (
            <a href={CV_PATH} download className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-surface px-5 text-sm font-semibold transition-colors hover:border-work/60 hover:text-work focus-visible:ring-2 focus-visible:ring-primary">
              <Download aria-hidden="true" className="size-4" /> {t("about.downloadCv")}
            </a>
          ) : null}
          {socials.map((link) => (
            <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.label} className="inline-flex size-11 items-center justify-center rounded-full border border-border bg-surface transition-colors hover:border-work/60 focus-visible:ring-2 focus-visible:ring-primary">
              <SocialIcon label={link.label} className="size-5" />
            </a>
          ))}
        </div>
      </div>
      <figure className="relative mx-auto w-full max-w-xs lg:max-w-none">
        <div className="rounded-panel bg-gradient-deep p-[2px]">
          <Image src="/about/portrait.webp" alt={t("about.portraitAlt")} width={480} height={640} priority className="aspect-[3/4] w-full rounded-[calc(var(--radius-panel)-2px)] object-cover" />
        </div>
        <figcaption className="absolute bottom-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-white/15 bg-black/60 px-3 py-1.5 text-xs font-medium text-white backdrop-blur">
          <span aria-hidden="true" className="size-2 rounded-full bg-success" /> {t("about.availableBadge")}
        </figcaption>
      </figure>
    </section>
  );
}
