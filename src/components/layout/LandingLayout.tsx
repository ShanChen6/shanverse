import * as React from "react";
import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { BackToTop } from "@/components/layout/BackToTop";
import { LayoutFrame } from "@/components/layout/LayoutFrame";
import { MobileBottomNavigation } from "@/components/layout/MobileBottomNavigation";
import { RevealOnScroll } from "@/components/layout/RevealOnScroll";
import { getTranslator } from "@/i18n/server";

type LandingLayoutProps = {
  children: ReactNode;
};

export async function LandingLayout({ children }: LandingLayoutProps) {
  const { t } = await getTranslator();
  return (
    <LayoutFrame>
      {/* First stop for keyboard users: jumps past the header and its navigation. */}
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-control focus:bg-surface-elevated focus:px-4 focus:py-2.5 focus:text-sm focus:font-medium focus:text-foreground focus:shadow-card focus:ring-2 focus:ring-primary">
        {t("common.skipToContent")}
      </a>
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">{children}</main>
      <SiteFooter />
      <MobileBottomNavigation />
      <BackToTop />
      <RevealOnScroll />
    </LayoutFrame>
  );
}
