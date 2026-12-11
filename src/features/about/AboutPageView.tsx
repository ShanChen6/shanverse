import * as React from "react";
import { Send } from "lucide-react";

import { LocalizedLink as Link } from "@/components/i18n/LocalizedLink";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { ROUTES } from "@/constants/routes";
import { getProjectData } from "@/features/projects/project-data";
import { getTranslator } from "@/i18n/server";
import { AboutHero } from "./components/AboutHero";
import { ExperienceSection } from "./components/ExperienceSection";
import { TianwuStorySection } from "./components/TianwuStorySection";
import { ToolkitSection } from "./components/ToolkitSection";
import { productPrinciples } from "./data/about.data";
import { buildToolkit } from "./toolkit";

/** About, recruiter first: hero, experience, toolkit, how I work, story and Tianwu, then a contact band. */
export async function AboutPageView() {
  const { t } = await getTranslator();
  const { projects } = await getProjectData().catch(() => ({ projects: [] }));

  return (
    <PageContainer rhythm="loose">
      <Breadcrumb items={[{ label: t("common.home"), href: ROUTES.HOME }, { label: t("about.breadcrumb") }]} />
      <AboutHero />
      <ExperienceSection projects={projects} />
      <ToolkitSection toolkit={buildToolkit(projects.map((project) => project.techStack))} />

      <section aria-labelledby="approach-heading" className="space-y-6">
        <SectionHeader titleId="approach-heading" eyebrow={t("about.approachEyebrow")} title={t("about.approachTitle")} description={t("about.approachDescription")} tone="work" />
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {productPrinciples.map((key, index) => (
            <li key={key} className="rounded-card border border-border bg-surface p-5">
              <span aria-hidden="true" className="text-gradient font-mono text-xl font-semibold leading-none tabular-nums">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="mb-1.5 mt-3 font-semibold">{t(`about.principles.${key}.title`)}</h3>
              <p className="text-sm leading-relaxed text-foreground-secondary">{t(`about.principles.${key}.description`)}</p>
            </li>
          ))}
        </ol>
      </section>

      <TianwuStorySection />

      <section aria-labelledby="about-cta" className="rounded-2xl border border-transparent p-6 [background:linear-gradient(var(--surface),var(--surface))_padding-box,linear-gradient(100deg,#2A4A9E,#8E5446_60%,#D9AF62)_border-box] sm:px-9 sm:py-8">
        <div className="flex flex-col gap-5">
          <div className="space-y-2">
            <h2 id="about-cta" className="text-2xl font-bold tracking-tight sm:text-[1.75rem]">{t("about.ctaTitle")}</h2>
            <p className="max-w-xl text-foreground-secondary">{t("about.ctaDescription")}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href={ROUTES.CONTACT} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-gradient-active px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
              <Send aria-hidden="true" className="size-4" /> {t("about.sendMessage")}
            </Link>
            <Link href={ROUTES.PROJECTS} className="inline-flex min-h-11 items-center rounded-full border border-border bg-surface-elevated px-5 text-sm font-semibold transition-colors hover:border-work/60 hover:text-work focus-visible:ring-2 focus-visible:ring-primary">
              {t("about.ctaProjects")}
            </Link>
          </div>
        </div>
      </section>
    </PageContainer>
  );
}
