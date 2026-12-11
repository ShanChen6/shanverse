import * as React from "react";

import { SectionHeader } from "@/components/layout/SectionHeader";
import { ROUTES } from "@/constants/routes";
import { ProjectCaseStudyRows } from "@/features/projects/components/ProjectCaseStudyRows";
import { getTranslator } from "@/i18n/server";
import type { Project } from "@/types/project";
/** Home "Selected work": up to three projects as case-study rows, image and text alternating sides. */
export async function FeaturedProjectsSection({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null;
  const { t } = await getTranslator();

  return (
    <section id="work" aria-labelledby="home-projects-heading" className="scroll-mt-24">
      <SectionHeader
        titleId="home-projects-heading"
        eyebrow={t("home.workEyebrow")}
        title={t("home.workTitle")}
        description={t("home.workDescription")}
        tone="work"
        link={{ href: ROUTES.PROJECTS, label: t("home.allProjects") }}
      />
      <ProjectCaseStudyRows projects={projects} className="mt-6" textFirst />
    </section>
  );
}
