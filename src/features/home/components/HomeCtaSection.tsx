import * as React from "react";

import { SocialIcon } from "@/components/common/icons/SocialIcon";
import { LocalizedLink as Link } from "@/components/i18n/LocalizedLink";
import { Button } from "@/components/ui/button";
import { getSocialLinks } from "@/config/social.config";
import { ROUTES } from "@/constants/routes";
import { getTranslator } from "@/i18n/server";

/** Closing band: one ask, with the contact page and the two profiles recruiters check. */
export async function HomeCtaSection() {
  const { t } = await getTranslator();
  const profiles = getSocialLinks().filter((link) => link.label === "GitHub" || link.label === "LinkedIn");

  return (
    <section aria-labelledby="home-cta-heading" className="bg-gradient-deep relative overflow-hidden rounded-panel p-7 text-white sm:p-10 lg:p-12">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 id="home-cta-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">{t("home.ctaTitle")}</h2>
          <p className="mt-2.5 text-[#E7E3DA]">{t("home.ctaDescription")}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg" className="border-0 bg-none bg-[#0B1020] text-white hover:bg-[#0B1020]/85 hover:opacity-100">
            <Link href={ROUTES.CONTACT}>{t("home.ctaContact")}</Link>
          </Button>
          {profiles.map(({ label, href }) => (
            <Button key={label} asChild variant="outline" size="lg" className="gap-2 border-white/45 bg-transparent text-white hover:bg-white/12 hover:text-white">
              <a href={href} target="_blank" rel="noopener noreferrer"><SocialIcon label={label} className="size-4" />{label}</a>
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
}
