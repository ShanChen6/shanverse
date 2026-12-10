import * as React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

import { FallbackCover } from "@/components/common/FallbackCover";
import { LocalizedLink as Link } from "@/components/i18n/LocalizedLink";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { ROUTES } from "@/constants/routes";
import { getTranslator } from "@/i18n/server";
import { cn } from "@/lib/cn";
import { safeImageSource } from "@/lib/notion-media";
import { normalizeTech } from "@/lib/tech-logos";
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
      <div className="mt-6">
        {projects.slice(0, 3).map((project, index) => {
          const image = safeImageSource(project.thumbnailImage) ?? safeImageSource(project.coverImage);
          const stack = [...new Set(project.techStack.map(normalizeTech).filter(Boolean))].slice(0, 5);
          const href = ROUTES.PROJECT_DETAIL(project.slug);
          return (
            <article
              key={project.id}
              aria-labelledby={`home-project-${project.id}`}
              className="grid items-center gap-6 border-t border-border py-8 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:gap-10 lg:gap-14"
            >
              <Link
                href={href}
                tabIndex={-1}
                aria-hidden="true"
                className={cn("group relative block aspect-[16/10] overflow-hidden rounded-card border border-border", index % 2 === 1 && "md:order-2")}
              >
                {image ? (
                  <Image src={image} alt="" fill sizes="(min-width: 768px) 55vw, 100vw" className="object-cover transition-transform duration-200 group-hover:scale-[1.03]" />
                ) : (
                  <FallbackCover kind="work" title={project.title} label={project.status ?? undefined} meta={stack.join(", ")} className="h-full transition-transform duration-200 group-hover:scale-[1.03]" />
                )}
              </Link>
              <div className="min-w-0">
                {project.status ? (
                  <span className="inline-flex rounded-control border border-border bg-surface-elevated px-2.5 py-0.5 text-xs font-medium text-foreground-secondary">{project.status}</span>
                ) : null}
                <h3 id={`home-project-${project.id}`} className="mt-3 text-2xl font-bold tracking-tight">
                  <Link href={href} className="rounded-sm hover:text-work focus-visible:ring-2 focus-visible:ring-primary">{project.title}</Link>
                </h3>
                <p className="mt-2 text-foreground-secondary">{project.summary?.trim() || project.description}</p>
                {project.highlights.length ? (
                  <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-foreground-secondary marker:text-work">
                    {project.highlights.slice(0, 3).map((item) => (
                      <li key={item.label}><b className="font-semibold text-foreground">{item.value}</b> {item.label}</li>
                    ))}
                  </ul>
                ) : null}
                {stack.length ? (
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {stack.map((tech) => (
                      <li key={tech} className="rounded-control border border-border bg-surface-elevated px-2 py-0.5 text-xs text-foreground-secondary">{tech}</li>
                    ))}
                  </ul>
                ) : null}
                <Link href={href} className="group mt-5 inline-flex items-center gap-1 rounded-sm text-sm font-semibold text-work focus-visible:ring-2 focus-visible:ring-primary">
                  {t("home.readCaseStudy")}
                  <ArrowRight aria-hidden="true" className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
