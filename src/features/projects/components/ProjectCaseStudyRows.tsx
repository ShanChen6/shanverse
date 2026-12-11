import * as React from "react";
import Image from "next/image";
import { ArrowRight, BriefcaseBusiness, Building2, CalendarRange } from "lucide-react";

import { StatusPill } from "@/components/common/StatusPill";
import { FallbackCover } from "@/components/common/FallbackCover";
import { LocalizedLink as Link } from "@/components/i18n/LocalizedLink";
import { ROUTES } from "@/constants/routes";
import { getTranslator } from "@/i18n/server";
import { cn } from "@/lib/cn";
import { safeImageSource } from "@/lib/notion-media";
import { normalizeTech } from "@/lib/tech-logos";
import type { Project } from "@/types/project";

/** Up to three projects as case-study rows, image and text alternating sides. Used on Home and Projects. */
export async function ProjectCaseStudyRows({ projects, className, textFirst = false }: { projects: Project[]; className?: string; /** Home starts with the text on the left; Projects starts with the image. */ textFirst?: boolean }) {
  const { t } = await getTranslator();
  return (
      <div className={className}>
        {projects.slice(0, 3).map((project, index) => {
          const image = safeImageSource(project.thumbnailImage) ?? safeImageSource(project.coverImage);
          const stack = [...new Set(project.techStack.map(normalizeTech).filter(Boolean))].slice(0, 5);
          const href = ROUTES.PROJECT_DETAIL(project.slug);
          const imageRight = textFirst ? index % 2 === 0 : index % 2 === 1;
          return (
            <article
              key={project.id}
              aria-labelledby={`home-project-${project.id}`}
              className={cn(
                "grid items-center gap-6 border-t border-border py-8 md:gap-10 lg:gap-14",
                // The image takes the narrower column, on whichever side it sits.
                imageRight ? "md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]" : "md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]",
              )}
            >
              <Link
                href={href}
                tabIndex={-1}
                aria-hidden="true"
                className={cn("media-depth media-lift group relative block aspect-video overflow-hidden rounded-card border border-border", imageRight && "md:order-2")}
              >
                {image ? (
                  <Image src={image} alt="" fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover transition-transform duration-200 group-hover:scale-[1.03]" />
                ) : (
                  <FallbackCover kind="work" title={project.title} label={t("projects.coverLabel")} meta={stack.slice(0, 3).join(", ")} className="absolute inset-0 aspect-auto transition-transform duration-200 group-hover:scale-[1.03]" />
                )}
              </Link>
              <div className="min-w-0">
                {project.status ? (
                  <StatusPill status={project.status} />
                ) : null}
                <h3 id={`home-project-${project.id}`} className="mt-3 text-2xl font-bold tracking-tight">
                  <Link href={href} className="rounded-sm hover:text-work focus-visible:ring-2 focus-visible:ring-primary">{project.title}</Link>
                </h3>
                <p className="mt-2 text-foreground-secondary">{project.summary?.trim() || project.description}</p>
                {project.role || project.timeline || project.company ? (
                  <dl className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-foreground-secondary">
                    {[
                      { icon: BriefcaseBusiness, label: t("projects.role"), value: project.role },
                      { icon: CalendarRange, label: t("projects.timeline"), value: project.timeline },
                      { icon: Building2, label: t("projects.company"), value: project.company },
                    ].filter((fact) => fact.value).map(({ icon: Icon, label, value }) => (
                      <div key={label} className="inline-flex items-center gap-2">
                        <dt className="contents"><Icon aria-hidden="true" className="size-4 shrink-0 text-work" /><span className="sr-only">{label}</span></dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
                {project.highlights.length ? (
                  <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-foreground-secondary marker:text-work">
                    {project.highlights.slice(0, 3).map((item) => (
                      <li key={item.label}><b className="font-semibold text-foreground">{item.value}</b> {item.label}</li>
                    ))}
                  </ul>
                ) : null}
                {stack.length ? (
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {stack.slice(0, 3).map((tech) => (
                      <li key={tech} className="rounded-control border border-border bg-surface-elevated px-2 py-0.5 text-xs text-foreground-secondary">{tech}</li>
                    ))}
                    {stack.length > 3 ? <li className="rounded-control border border-border bg-surface-elevated px-2 py-0.5 text-xs text-foreground-secondary">+{stack.length - 3}</li> : null}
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
  );
}
