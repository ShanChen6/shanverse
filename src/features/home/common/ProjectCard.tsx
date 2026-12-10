"use client";

import * as React from "react";
import Image from "next/image";

import { FallbackCover } from "@/components/common/FallbackCover";
import { LocalizedLink as Link } from "@/components/i18n/LocalizedLink";
import { ROUTES } from "@/constants/routes";
import { useI18n } from "@/i18n/client";
import { safeImageSource } from "@/lib/notion-media";
import { normalizeTech } from "@/lib/tech-logos";
import type { Project } from "@/types/project";

/** Project card for lists: image or designed work cover, status, name, one line, max three technologies. The whole card links to the project. */
export function ProjectCard({ project }: { project: Project; variant?: "default" | "featured" }) {
  const { t } = useI18n();
  const image = safeImageSource(project.thumbnailImage) ?? safeImageSource(project.coverImage);
  const technologies = [...new Set(project.techStack.map(normalizeTech).filter(Boolean))];
  const shown = technologies.slice(0, 3);
  const rest = technologies.length - shown.length;
  const text = project.summary?.trim() || project.description.trim();

  return (
    <article aria-label={project.title} className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-card border border-border bg-surface transition-colors hover:border-work/40">
      <div data-card-media className="relative aspect-[16/10] overflow-hidden border-b border-border">
        {image ? (
          <Image src={image} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-200 group-hover:scale-[1.03]" />
        ) : (
          <FallbackCover kind="work" title={project.title} label={project.status ?? undefined} meta={shown.join(", ")} className="h-full transition-transform duration-200 group-hover:scale-[1.03]" />
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-3 p-5">
        {project.status ? <span className="w-max rounded-control border border-border bg-surface-elevated px-2.5 py-0.5 text-xs font-medium text-foreground-secondary">{project.status}</span> : null}
        <h3 className="line-clamp-2 text-lg font-semibold leading-snug tracking-tight wrap-anywhere">
          <Link
            href={ROUTES.PROJECT_DETAIL(project.slug)}
            aria-label={t("projects.viewProject", { title: project.title })}
            className="rounded-sm transition-colors after:absolute after:inset-0 after:rounded-card after:content-[''] group-hover:text-work focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-primary"
          >
            {project.title}
          </Link>
        </h3>
        {text ? <p className="line-clamp-2 text-sm leading-6 text-foreground-secondary wrap-anywhere sm:line-clamp-3">{text}</p> : null}
        {shown.length ? (
          <ul className="mt-auto flex flex-wrap items-center gap-1.5 pt-1">
            {shown.map((tech) => <li key={tech} className="rounded-control border border-border bg-surface-elevated px-2 py-0.5 text-xs text-foreground-secondary">{tech}</li>)}
            {rest > 0 ? <li aria-label={t("projects.moreTechnologies", { count: rest })} className="rounded-control border border-border bg-surface-elevated px-2 py-0.5 text-xs text-foreground-secondary">+{rest}</li> : null}
          </ul>
        ) : null}
      </div>
    </article>
  );
}
