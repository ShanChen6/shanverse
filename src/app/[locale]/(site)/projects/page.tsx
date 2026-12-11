import type { Metadata } from "next";
import { PageContainer, PageHeader } from "@/components/layout";
import * as React from "react";
import { Suspense } from "react";

import { Breadcrumb } from "@/components/layout/breadcrumb";
import { ProjectCaseStudyRows } from "@/features/projects/components/ProjectCaseStudyRows";
import { ProjectResults, ProjectResultsFromUrl } from "@/features/projects/components/ProjectResults";
import { ROUTES } from "@/constants/routes";
import { getProjectData } from "@/features/projects/project-data";
import { getTranslator } from "@/i18n/server";
import { ProjectsDataSkeleton } from "@/components/common/PageSkeletons";
import { buildPageMetadata } from "@/config/seo.config";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getTranslator();
  return buildPageMetadata({ locale, path: "/projects", title: t("metadata.projectsTitle"), description: t("projects.description"), keywords: ["software projects", "web development", "case studies"] });
}

async function ProjectsDataSection() {
  const data = await getProjectData();
  const featuredRows = <ProjectCaseStudyRows projects={data.projects.filter((project) => project.featured).slice(0, 3)} className="mt-6" />;
  // The prerendered HTML holds the unfiltered first page; ?status and ?page are applied in the browser.
  return (
    <Suspense fallback={<ProjectResults data={data} featuredRows={featuredRows} />}>
      <ProjectResultsFromUrl data={data} featuredRows={featuredRows} />
    </Suspense>
  );
}

export default async function ProjectsPage() {
  const { t } = await getTranslator();
  return <PageContainer>
    <Breadcrumb items={[{ label: t("common.home"), href: ROUTES.HOME }, { label: t("common.projects") }]} />
    <PageHeader eyebrow={t("projects.pageEyebrow")} title={t("projects.title")} description={t("projects.description")} />
    <Suspense fallback={<ProjectsDataSkeleton label={t("common.loadingProjects")} />}><ProjectsDataSection /></Suspense>
  </PageContainer>;
}
