import * as React from "react";
import { ArrowRight, ChevronDown, GraduationCap } from "lucide-react";

import { LocalizedLink as Link } from "@/components/i18n/LocalizedLink";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { ROUTES } from "@/constants/routes";
import { getTranslator } from "@/i18n/server";
import type { Project } from "@/types/project";
import { education, experience, EXPERIENCE_VISIBLE, type ExperienceEntry } from "../data/about.data";

/** Work history by workplace, newest first, with the projects built there; education below. */
export async function ExperienceSection({ projects }: { projects: Project[] }) {
  const { t } = await getTranslator();
  const bySlug = new Map(projects.map((project) => [project.title.trim().toLowerCase(), project]));
  const listed = new Set(experience.flatMap((entry) => entry.keyProjects.map((title) => title.toLowerCase())));
  const others = projects.filter((project) => !listed.has(project.title.trim().toLowerCase()) && !project.company).length;
  const years = (from: number, to: number | null) => `${from} – ${to ?? t("about.present")}`;

  const item = (entry: ExperienceEntry) => (
    <li key={entry.key} className="relative grid gap-2 pb-8 pl-8 last:pb-0 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-6 sm:pl-0">
      <span aria-hidden="true" className="absolute left-[5px] top-2 size-2.5 rounded-full bg-gradient-active ring-4 ring-background sm:left-[calc(8rem+1.5rem-5px)]" />
      <p className="text-sm font-semibold tabular-nums text-work sm:pt-0.5">{years(entry.from, entry.to)}</p>
      <div className="space-y-2 sm:pl-8">
        <h3 className="text-lg font-semibold">{t(`about.experience.${entry.key}.role`)}</h3>
        <p className="flex flex-wrap items-center gap-2 text-sm text-foreground-secondary">
          {t(`about.experience.${entry.key}.org`)}
          <span className="rounded-full border border-border bg-surface-elevated px-2 py-0.5 text-xs font-medium">{t(`about.kinds.${entry.kind}`)}</span>
        </p>
        <p className="text-sm leading-6 text-foreground-secondary">{t(`about.experience.${entry.key}.description`)}</p>
        {entry.keyProjects.length ? (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="text-xs font-semibold uppercase tracking-[0.06em] text-muted">{t("about.keyProjects")}</span>
            {entry.keyProjects.map((title) => {
              const project = bySlug.get(title.toLowerCase());
              const chip = "inline-flex items-center gap-1 rounded-full border border-border bg-surface px-3 py-1 text-sm";
              return project ? (
                <Link key={title} href={ROUTES.PROJECT_DETAIL(project.slug)} className={`${chip} group transition-colors hover:border-work/60 hover:text-work focus-visible:ring-2 focus-visible:ring-primary`}>
                  {project.title} <ArrowRight aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              ) : <span key={title} className={chip}>{title}</span>;
            })}
            {entry.countOtherProjects && others > 0 ? (
              <Link href={ROUTES.PROJECTS} className="rounded-full px-2 py-1 text-sm font-medium text-work hover:underline focus-visible:ring-2 focus-visible:ring-primary">
                {t("about.moreProjects", { count: others })}
              </Link>
            ) : null}
          </div>
        ) : null}
      </div>
    </li>
  );

  const line = "relative before:absolute before:bottom-2 before:left-[9px] before:top-2 before:w-px before:bg-border sm:before:left-[calc(8rem+1.5rem)]";
  const shown = experience.slice(0, EXPERIENCE_VISIBLE);
  const rest = experience.slice(EXPERIENCE_VISIBLE);

  return (
    <section aria-labelledby="experience-heading" className="space-y-8">
      <SectionHeader titleId="experience-heading" eyebrow={t("about.experienceEyebrow")} title={t("about.experienceTitle")} description={t("about.experienceDescription")} tone="work" />
      <ol className={line}>{shown.map(item)}</ol>
      {rest.length ? (
        <details className="group">
          <summary className="inline-flex min-h-10 cursor-pointer list-none items-center gap-2 text-sm font-semibold text-work focus-visible:ring-2 focus-visible:ring-primary [&::-webkit-details-marker]:hidden">
            {t("about.showAllExperience")} <ChevronDown aria-hidden="true" className="size-4 transition-transform group-open:rotate-180" />
          </summary>
          <ol className={`${line} mt-6`}>{rest.map(item)}</ol>
        </details>
      ) : null}
      <div className="flex flex-col gap-4 rounded-card border border-border bg-surface p-5 sm:flex-row sm:items-start sm:gap-8">
        <p className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold"><GraduationCap aria-hidden="true" className="size-5 text-work" /> {t("about.educationLabel")}</p>
        <ul className="grid flex-1 gap-3 sm:grid-cols-2">
          {education.map((entry) => (
            <li key={entry.key} className="space-y-0.5">
              <p className="font-medium">{t(`about.education.${entry.key}.title`)}</p>
              <p className="text-sm text-foreground-secondary">{t(`about.education.${entry.key}.org`)}</p>
              <p className="text-xs tabular-nums text-muted">{years(entry.from, entry.to)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
