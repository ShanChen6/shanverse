"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { BriefcaseBusiness } from "lucide-react";

import { EmptyState } from "@/components/common/EmptyState";
import { LocalizedLink as Link } from "@/components/i18n/LocalizedLink";
import { Pagination, paginationLabels } from "@/components/layout/pagination";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { Tianwu, TianwuShip } from "@/components/mascot/Tianwu";
import { chipClassName } from "@/components/ui/chip";
import { ROUTES } from "@/constants/routes";
import { ProjectCard } from "@/features/home/common/ProjectCard";
import { filterProjects, parseProjectQuery, PROJECTS_PER_PAGE, projectHref, uniqueNames } from "@/features/projects/project-query";
import { useI18n } from "@/i18n/client";
import type { Project } from "@/types/project";

export type ProjectResultsData = { projects: Project[]; hasError: boolean };

const textLinkClass = "rounded-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-primary";

/**
 * Status chips, Featured rows and the paged grid for /projects. The page is static, so ?status and
 * ?page are read in the browser; the prerendered HTML shows the unfiltered first page.
 * featuredRows is the server-rendered case-study block for the Featured projects.
 */
export function ProjectResults({ data, featuredRows, params = {} }: { data: ProjectResultsData; featuredRows: React.ReactNode; params?: Record<string, string> }) {
  const { t } = useI18n();
  const query = parseProjectQuery(params);
  const statuses = uniqueNames(data.projects.map((project) => project.status ?? ""));
  const filtered = filterProjects(data.projects, { ...query, q: "", tech: "", tag: "" });
  // Featured = up to three ticked projects, shown only when no status is picked; a status chip
  // hides Featured and pages every matching project.
  const featured = query.status ? [] : data.projects.filter((project) => project.featured).slice(0, 3);
  const featuredIds = new Set(featured.map((project) => project.id));
  const gridProjects = filtered.filter((project) => !featuredIds.has(project.id));
  const totalPages = Math.max(1, Math.ceil(gridProjects.length / PROJECTS_PER_PAGE));
  const currentPage = Math.min(query.page, totalPages);
  const pageProjects = gridProjects.slice((currentPage - 1) * PROJECTS_PER_PAGE, currentPage * PROJECTS_PER_PAGE);

  if (data.hasError) {
    return (
      <section role="status" className="rounded-card border border-border bg-surface px-6 py-16 text-center shadow-card">
        <BriefcaseBusiness aria-hidden="true" className="mx-auto mb-4 size-10 text-work" />
        <h2 className="text-2xl font-semibold">{t("projects.loadErrorTitle")}</h2>
        <p className="mx-auto mb-6 mt-3 max-w-lg text-foreground-secondary">{t("errors.dataUnavailable")}</p>
        <Link href={projectHref(query)} className={textLinkClass}>{t("common.retry")}</Link>
      </section>
    );
  }

  return (
    <>
      {statuses.length > 1 ? (
        <nav aria-label={t("projects.statusFilter")} className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          <Link href={projectHref(query, { status: "", page: 1 })} aria-current={!query.status ? "true" : undefined} className={chipClassName(!query.status)}>{t("common.all")}</Link>
          {statuses.map((status) => {
            const active = query.status.toLowerCase() === status.toLowerCase();
            return <Link key={status} href={projectHref(query, { status: active ? "" : status, page: 1 })} aria-current={active ? "true" : undefined} className={chipClassName(active)}>{status}</Link>;
          })}
        </nav>
      ) : null}

      {featured.length && currentPage === 1 ? (
        <section aria-labelledby="featured-project-heading">
          <SectionHeader titleId="featured-project-heading" eyebrow={t("projects.featuredEyebrow")} title={t("projects.featured")} description={t("projects.featuredDescription")} />
          {featuredRows}
        </section>
      ) : null}

      {filtered.length === 0 ? (
        <EmptyState
          illustration={data.projects.length === 0 ? <TianwuShip className="h-auto w-full" /> : <Tianwu pose="determined" className="h-auto w-full" />}
          note={data.projects.length === 0 ? t("mascot.emptyComing") : t("mascot.emptySearching")}
          title={data.projects.length === 0 ? t("projects.emptyNoneTitle") : t("projects.emptyNoMatchTitle")}
          description={data.projects.length === 0 ? t("projects.emptyNoneDescription") : t("projects.emptyNoMatchDescription")}
          action={query.status ? <Link href={ROUTES.PROJECTS} className={textLinkClass}>{t("blog.clearFilters")}</Link> : undefined}
        />
      ) : pageProjects.length ? (
        <section aria-labelledby="project-grid-heading" className="space-y-6">
          {query.status ? (
            <h2 id="project-grid-heading" className="text-xl font-bold tracking-tight">{t("projects.resultsTitle", { status: query.status })}</h2>
          ) : (
            <SectionHeader titleId="project-grid-heading" eyebrow={t("projects.otherEyebrow")} title={t("projects.otherProjects")} description={t("projects.otherDescription")} />
          )}
          <div className="grid grid-fill-last gap-6 sm:grid-cols-2 lg:grid-cols-3">{pageProjects.map((project) => <ProjectCard key={project.id} project={project} />)}</div>
          <Pagination currentPage={currentPage} totalPages={totalPages} hrefBuilder={(page) => projectHref(query, { page })} labels={paginationLabels(t)} className="justify-center border-t border-border pt-6" />
        </section>
      ) : null}
    </>
  );
}

/** Reads the query from the URL; render it inside <Suspense fallback={<ProjectResults ... />}>. */
export function ProjectResultsFromUrl(props: { data: ProjectResultsData; featuredRows: React.ReactNode }) {
  const searchParams = useSearchParams();
  return <ProjectResults {...props} params={Object.fromEntries(searchParams)} />;
}
