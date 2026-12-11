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
    <li key={entry.key} className="relative grid gap-1.5 pb-7 pl-7 last:pb-0 sm:grid-cols-[7.25rem_minmax(0,1fr)] sm:gap-8 sm:pl-0">
      <span aria-hidden="true" className="absolute left-0 top-2 size-3 rounded-full border-2 border-work bg-background sm:left-[calc(8.25rem-6px)]" />
      <p className="font-mono text-[0.8125rem] font-semibold tabular-nums text-work sm:pt-4 sm:text-right">{years(entry.from, entry.to)}</p>
      <div className="rounded-card border border-border bg-surface px-5 py-4">
        <h3 className="text-[1.0625rem] font-semibold">{t(`about.experience.${entry.key}.role`)}</h3>
        <p className="mt-0.5 flex flex-wrap items-center gap-2.5 text-sm text-foreground-secondary">
          {t(`about.experience.${entry.key}.org`)}
          <span className="rounded-full border border-border px-2 py-0.5 text-xs text-muted">{t(`about.kinds.${entry.kind}`)}</span>
        </p>
        <p className="mt-2 text-[0.90625rem] leading-relaxed text-foreground-secondary">{t(`about.experience.${entry.key}.description`)}</p>
        {entry.keyProjects.length ? (
          <div className="mt-2.5 flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-sm">
            <span className="text-xs uppercase tracking-[0.06em] text-muted">{t("about.keyProjects")}</span>
            {entry.keyProjects.map((title) => {
              const project = bySlug.get(title.toLowerCase());
              return project ? (
                <Link key={title} href={ROUTES.PROJECT_DETAIL(project.slug)} className="group inline-flex items-center gap-1 rounded-sm font-semibold text-work focus-visible:ring-2 focus-visible:ring-primary">
                  {project.title} <ArrowRight aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              ) : <span key={title} className="font-semibold text-foreground-secondary">{title}</span>;
            })}
            {entry.countOtherProjects && others > 0 ? (
              <Link href={ROUTES.PROJECTS} className="rounded-full border border-border px-2.5 py-0.5 text-foreground-secondary hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary">
                {t("about.moreProjects", { count: others })}
              </Link>
            ) : null}
          </div>
        ) : null}
      </div>
    </li>
  );

  // The gradient line runs through the ring dots, between the years and the cards.
  const line = "relative before:absolute before:bottom-2 before:left-[5px] before:top-2 before:w-0.5 before:bg-[linear-gradient(#2A4A9E,#8E5446_60%,#D9AF62)] before:opacity-60 sm:before:left-[calc(8.25rem-1px)]";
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
      <div className="flex flex-col gap-3 rounded-card border border-dashed border-border px-5 py-4 sm:flex-row sm:items-start sm:gap-5">
        <p className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-work"><GraduationCap aria-hidden="true" className="size-4" /> {t("about.educationLabel")}</p>
        <ul className="grid gap-2">
          {education.map((entry) => (
            <li key={entry.key} className="flex flex-wrap items-baseline gap-x-3.5 gap-y-1">
              <b className="font-semibold">{t(`about.education.${entry.key}.title`)}</b>
              <span className="text-foreground-secondary">{t(`about.education.${entry.key}.org`)}</span>
              <span className="font-mono text-[0.8125rem] tabular-nums text-muted">{years(entry.from, entry.to)}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
