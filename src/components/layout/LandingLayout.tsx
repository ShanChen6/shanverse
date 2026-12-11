import * as React from "react";
import type { ReactNode } from "react";
import { Header } from "@/components/layout/Header";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { BackToTop } from "@/components/layout/BackToTop";
import { LayoutFrame } from "@/components/layout/LayoutFrame";
import { MobileBottomNavigation } from "@/components/layout/MobileBottomNavigation";
import { RevealOnScroll } from "@/components/layout/RevealOnScroll";

type LandingLayoutProps = {
  children: ReactNode;
};

export function LandingLayout({ children }: LandingLayoutProps) {
  return (
    <LayoutFrame>
      <Header />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <MobileBottomNavigation />
      <BackToTop />
      <RevealOnScroll />
    </LayoutFrame>
  );
}
