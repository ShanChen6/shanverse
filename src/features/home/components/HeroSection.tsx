"use client";

import * as React from "react";
import { Clock, Globe, MapPin } from "lucide-react";

import { LocalizedLink as Link } from "@/components/i18n/LocalizedLink";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";
import { useI18n } from "@/i18n/client";

/** Hà Nội time, ticking each minute. Empty on the server so it never mismatches. */
function LocalTime() {
  const [time, setTime] = React.useState<string | null>(null);
  React.useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Ho_Chi_Minh" });
    const update = () => setTime(format.format(new Date()));
    update();
    const timer = window.setInterval(update, 30_000);
    return () => window.clearInterval(timer);
  }, []);
  return <b className="font-mono font-semibold tabular-nums text-foreground">{time ?? "--:--"}</b>;
}

export function HeroSection() {
  const { t } = useI18n();

  return (
    <div className="min-w-0 space-y-6 lg:col-span-7">
      <p className="inline-flex items-center gap-2 rounded-full border border-success/30 bg-success/10 px-3 py-1.5 text-xs font-medium text-success">
        <span aria-hidden="true" className="size-2 rounded-full bg-success" />
        {t("home.heroBadge")}
      </p>

      <h1 className="max-w-3xl text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem]">
        {t("home.heroTitleStart")} <span className="text-gradient">{t("home.heroTitleHighlight")}</span>
        {t("home.heroTitleEnd")}
      </h1>

      <p className="max-w-2xl text-pretty text-base leading-7 text-foreground-secondary sm:text-lg sm:leading-8">
        {t("home.heroDescription")}
      </p>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
        <Button asChild size="lg" className="bg-gradient-active w-full border-0 text-white hover:opacity-95 sm:w-auto">
          <Link href={ROUTES.PROJECTS}>{t("home.heroWorkCta")}</Link>
        </Button>
        <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
          <Link href={ROUTES.CONTACT}>{t("home.heroContactCta")}</Link>
        </Button>
      </div>

      <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-foreground-secondary">
        <li className="inline-flex items-center gap-1.5"><MapPin aria-hidden="true" className="size-4 text-muted" />{t("home.heroBased")}</li>
        <li className="inline-flex items-center gap-1.5"><Clock aria-hidden="true" className="size-4 text-muted" /><LocalTime /> {t("home.heroLocalTime")}</li>
        <li className="inline-flex items-center gap-1.5"><Globe aria-hidden="true" className="size-4 text-muted" />{t("home.heroRemote")}</li>
      </ul>
    </div>
  );
}
