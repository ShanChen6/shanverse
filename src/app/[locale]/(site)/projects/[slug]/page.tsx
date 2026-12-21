import * as React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { LocalizedLink as Link } from "@/components/i18n/LocalizedLink";
import { notFound, unstable_rethrow } from "next/navigation";
import { ArrowLeft, ArrowRight, BriefcaseBusiness, Building2, CalendarRange, CircleDot, ExternalLink, Lock } from "lucide-react";
import { DetailFacts } from "@/components/layout/DetailFacts";

import { createTableOfContents } from "@/components/common/notion/table-of-contents";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { StatusPill } from "@/components/common/StatusPill";
import { FallbackCover } from "@/components/common/FallbackCover";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { SocialIcon } from "@/components/common/icons/SocialIcon";
import { ArticleTableOfContents } from "@/features/blog/components/ArticleTableOfContents";
import { techLogo } from "@/lib/tech-logos";
import { ProjectCard } from "@/features/home/common/ProjectCard";
import { caseStudyTocBlocks, splitCaseStudy } from "@/features/projects/case-study";
import { splitReferences } from "@/features/blog/post-sections";
import { ReferenceList } from "@/features/blog/components/ReferenceList";
import { ProjectActionBar } from "@/features/projects/components/ProjectActionBar";
import { CaseStudyView } from "@/features/projects/components/CaseStudyView";
import {
  getProjectDetail,
  getAdjacentProjects,
  getRelatedProjects,
} from "@/features/projects/project-detail-data";
import { ROUTES } from "@/constants/routes";
import { JsonLd } from "@/components/seo/JsonLd";
import { ogImagePath } from "@/config/og";
import { buildAbsoluteUrl, localizedAlternates, safeMetadataImage, SEO_CONFIG } from "@/config/seo.config";
import { getProjectData } from "@/features/projects/project-data";
import { getTranslator } from "@/i18n/server";

type Props = { params: Promise<{ slug: string }> };

// Published projects are built ahead of time; a project added later renders on its first visit.
export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
  const { projects } = await getProjectData();
  return projects.map(({ slug }) => ({ slug }));
}

function safeExternalUrl(value: string | null) {
  if (!value) return null;
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol) ? url.toString() : null;
  } catch {
    return null;
  }
}


export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { locale, t } = await getTranslator();
  try {
    const project = await getProjectDetail(slug);
    // Throwing here gives search bots a real 404: they wait for metadata before the page streams.
    if (!project) notFound();
    const description =
      project.description || t("metadata.projectCaseStudy", { title: project.title });
    const canonical = buildAbsoluteUrl(`/${locale}/projects/${encodeURIComponent(project.slug)}`);
    const image = buildAbsoluteUrl(
      ogImagePath({
        kind: "project",
        title: project.title,
        label: project.company ?? project.role,
        meta: project.description,
      }),
    );
    return {
      title: { absolute: `${project.title} | Shanverse` },
      description,
      alternates: localizedAlternates(locale, `/projects/${encodeURIComponent(project.slug)}`),
      keywords: [...new Set([...project.techStack, ...project.tags])],
      openGraph: {
        type: "website",
        url: canonical, siteName: SEO_CONFIG.siteName, locale: locale === "vi" ? "vi_VN" : "en_US",
        title: project.title,
        description,
        images: [{ url: image, width: 1200, height: 630, alt: project.title }],
      },
      twitter: {
        card: "summary_large_image",
        title: project.title,
        description,
        images: [image],
      },
    };
  } catch (error) {
    unstable_rethrow(error);
    return {
      title: { absolute: t("metadata.projectFallbackTitle") },
      description: t("metadata.projectFallbackDescription"),
      robots: { index: false, follow: false },
    };
  }
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = await getProjectDetail(slug);
  if (!project) notFound();

  // A closing "Tài liệu tham khảo" section becomes a compact link list, as at the end of a post.
  const { body: blocks, references } = splitReferences(project.contentBlocks ?? []);
  const caseStudy = splitCaseStudy(blocks);
  const { items: toc, headingIds } = createTableOfContents(caseStudyTocBlocks(caseStudy));
  const relatedProjects = await getRelatedProjects(project).catch(() => []);
  const { previous, next } = await getAdjacentProjects(project).catch(() => ({ previous: null, next: null }));
  const cover = project.coverImage ?? project.thumbnailImage;
  // Work done at a company keeps its source private, even when Notion still has a repository link.
  const githubUrl = project.company ? null : safeExternalUrl(project.githubUrl);
  const liveUrl = safeExternalUrl(project.liveUrl);
  const { locale, t } = await getTranslator();
  const canonical = buildAbsoluteUrl(`/${locale}/projects/${encodeURIComponent(project.slug)}`);
  const contentLocale = locale === "en" ? "en" : "vi";

  const tags = project.tags.length ? (
    <div className="rounded-card border border-border bg-surface p-4">
      <p className="mb-3 text-sm font-semibold">{t("projects.tagsLabel")}</p>
      <ul className="flex flex-wrap gap-2">
        {project.tags.map((tag) => <li key={tag} className="rounded-full border border-border bg-surface-elevated px-2.5 py-1 text-xs text-foreground-secondary">{tag}</li>)}
      </ul>
    </div>
  ) : null;

  return (
    <article className="mx-auto max-w-page space-y-10 px-page py-6 sm:py-8">
        <JsonLd data={[{ "@context": "https://schema.org", "@type": "SoftwareSourceCode", name: project.title, description: project.description, image: safeMetadataImage(project.coverImage ?? project.thumbnailImage), dateCreated: project.createdAt, dateModified: project.updatedAt, author: { "@type": "Person", name: SEO_CONFIG.author }, url: canonical, codeRepository: githubUrl ?? undefined, runtimePlatform: project.techStack.join(", "), keywords: [...project.techStack, ...project.tags].join(", ") }, { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: buildAbsoluteUrl(`/${locale}`) }, { "@type": "ListItem", position: 2, name: "Projects", item: buildAbsoluteUrl(`/${locale}/projects`) }, { "@type": "ListItem", position: 3, name: project.title, item: canonical }] }]} />
        <div className="grid items-center gap-8 min-[90rem]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] min-[90rem]:gap-12">
        <header className="min-w-0 space-y-5">
          <Breadcrumb
            items={[
              { label: t("common.home"), href: ROUTES.HOME },
              { label: t("common.projects"), href: ROUTES.PROJECTS },
              { label: project.title },
            ]}
          />
          {project.status ? <StatusPill status={project.status} /> : null}
          <h1 className="text-balance text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">{project.title}</h1>
          {project.description ? (
            <p lang="vi" className="max-w-3xl text-pretty text-lg leading-8 text-foreground-secondary">{project.description}</p>
          ) : null}
          {project.role || project.timeline ? (
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-foreground-secondary">
              {project.role ? (
                <span className="inline-flex items-center gap-2"><BriefcaseBusiness aria-hidden="true" className="size-4 text-work" /><span className="sr-only">{t("projects.role")}:</span>{project.role}</span>
              ) : null}
              {project.timeline ? (
                <span className="inline-flex items-center gap-2"><CalendarRange aria-hidden="true" className="size-4 text-work" /><span className="sr-only">{t("projects.timeline")}:</span>{project.timeline}</span>
              ) : null}
            </div>
          ) : null}
          {githubUrl || liveUrl || project.company ? (
            <div id="project-actions" className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              {liveUrl ? (
                <a href={liveUrl} target="_blank" rel="noopener noreferrer" aria-label={t("projects.liveDemoOf", { title: project.title })} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-gradient-active px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
                  {t("projects.viewLiveDemo")} <ExternalLink aria-hidden="true" className="size-4" />
                </a>
              ) : null}
              {githubUrl ? (
                <a href={githubUrl} target="_blank" rel="noopener noreferrer" aria-label={t("projects.sourceOnGitHub", { title: project.title })} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-semibold transition-colors hover:border-work/60 hover:text-work focus-visible:ring-2 focus-visible:ring-primary">
                  <SocialIcon label="GitHub" className="size-4" /> {t("projects.viewSource")}
                </a>
              ) : null}
              {project.company ? (
                <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-2 text-sm text-foreground-secondary"><Lock aria-hidden="true" className="size-[15px] text-work" />{t("projects.privateSource", { company: project.company })}</p>
              ) : null}
            </div>
          ) : null}
          {project.techStack.length ? (
            <ul aria-label={t("projects.techStack")} className="flex flex-wrap gap-2">
              {project.techStack.map((technology) => {
                const logo = techLogo(technology);
                return (
                  <li key={technology} className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 text-sm text-foreground-secondary">
                    {logo ? <img src={logo} alt="" width={16} height={16} loading="lazy" className="size-4 object-contain" /> : null}
                    {technology}
                  </li>
                );
              })}
            </ul>
          ) : null}
        </header>

        <figure className="media-depth relative aspect-[2/1] overflow-hidden rounded-panel border border-border bg-surface lg:aspect-[3.2/1] min-[90rem]:aspect-[16/10]">
          {cover ? (
            <Image src={cover} alt={t("projects.coverAlt", { title: project.title })} fill priority unoptimized={!cover.startsWith("/")} sizes="(min-width: 1024px) 1600px, 100vw" className="object-cover" />
          ) : (
            <FallbackCover kind="work" title={project.title} label={t("projects.coverLabel")} meta={project.techStack.slice(0, 4).join(", ")} className="absolute inset-0 aspect-auto p-6 sm:p-8" />
          )}
        </figure>
        </div>

        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,720px)_280px] lg:justify-between lg:gap-[clamp(2rem,5vw,4.5rem)] min-[90rem]:grid-cols-[240px_minmax(0,720px)_280px]">
          <DetailFacts
            label={project.title}
            back={{ href: ROUTES.PROJECTS, label: t("projects.allProjects") }}
            accentClassName="text-work"
            facts={[
              ...(project.status ? [{ icon: CircleDot, label: t("projects.status"), value: project.status }] : []),
              ...(project.role ? [{ icon: BriefcaseBusiness, label: t("projects.role"), value: project.role }] : []),
              ...(project.company ? [{ icon: Building2, label: t("projects.company"), value: project.company }] : []),
              ...(project.timeline ? [{ icon: CalendarRange, label: t("projects.timeline"), value: project.timeline }] : []),
            ]}
            sections={[
              project.techStack.length > 0 && {
                title: t("projects.techStack"),
                content: (
                  <ul className="flex flex-wrap gap-1.5">
                    {project.techStack.map((technology) => {
                      const logo = techLogo(technology);
                      return (
                        <li key={technology} className="inline-flex min-h-7 items-center gap-1.5 rounded-full border border-border bg-surface-elevated px-2.5 text-xs text-foreground-secondary">
                          {logo ? <img src={logo} alt="" width={14} height={14} loading="lazy" className="size-3.5 object-contain" /> : null}
                          {technology}
                        </li>
                      );
                    })}
                  </ul>
                ),
              },
              Boolean(githubUrl || liveUrl || project.company) && {
                content: (
                  <div className="grid gap-2">
                    {liveUrl ? (
                      <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-gradient-active px-4 font-semibold text-white transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-primary">
                        {t("projects.viewLiveDemo")} <ExternalLink aria-hidden="true" className="size-4" />
                      </a>
                    ) : null}
                    {githubUrl ? (
                      <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-border bg-surface-elevated px-4 font-semibold transition-colors hover:border-work/60 hover:text-work focus-visible:ring-2 focus-visible:ring-primary">
                        <SocialIcon label="GitHub" className="size-4" /> {t("projects.viewSource")}
                      </a>
                    ) : null}
                    {project.company ? (
                      <p className="flex gap-2 text-xs leading-5 text-foreground-secondary"><Lock aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-work" />{t("projects.privateSource", { company: project.company })}</p>
                    ) : null}
                  </div>
                ),
              },
            ]}
          />
          <div data-blog-content lang="vi" className="min-w-0">
            {blocks.length ? (
              <>
                <CaseStudyView study={caseStudy} headingIds={headingIds} title={project.title} locale={contentLocale} />
                {references.length ? <ReferenceList title={t("blog.references")} items={references} /> : null}
              </>
            ) : (
              <section className="rounded-card border border-dashed border-border bg-surface p-6 text-foreground-secondary">
                <h2 className="font-semibold text-foreground">{t("projects.caseStudyPendingTitle")}</h2>
                <p className="mt-2">{t("projects.caseStudyPendingDescription")}</p>
              </section>
            )}
            {previous || next ? (
              <nav aria-label={t("projects.adjacentLabel")} className="mt-12 grid gap-4 border-t border-border pt-8 sm:grid-cols-2">
                {previous ? (
                  <Link href={ROUTES.PROJECT_DETAIL(previous.slug)} rel="prev" className="group flex min-h-16 min-w-0 flex-col gap-1 rounded-card border border-border bg-surface p-4 transition-colors hover:border-work/50 focus-visible:ring-2 focus-visible:ring-primary">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted"><ArrowLeft aria-hidden="true" className="size-3.5 transition-transform group-hover:-translate-x-0.5" /> {t("projects.previousProject")}</span>
                    <span className="line-clamp-2 font-semibold group-hover:text-work">{previous.title}</span>
                  </Link>
                ) : <span aria-hidden="true" className="hidden sm:block" />}
                {next ? (
                  <Link href={ROUTES.PROJECT_DETAIL(next.slug)} rel="next" className="group flex min-h-16 min-w-0 flex-col gap-1 rounded-card border border-border bg-surface p-4 transition-colors hover:border-work/50 focus-visible:ring-2 focus-visible:ring-primary sm:items-end sm:text-right">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted">{t("projects.nextProject")} <ArrowRight aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-x-0.5" /></span>
                    <span className="line-clamp-2 font-semibold group-hover:text-work">{next.title}</span>
                  </Link>
                ) : null}
              </nav>
            ) : null}
          </div>

          {toc.length >= 2 ? (
            <ArticleTableOfContents items={toc} label={t("blog.onThisPage")} mobileLabel={t("blog.toc")} extra={tags} />
          ) : tags ? (
            <aside className="lg:sticky lg:top-24">{tags}</aside>
          ) : null}
        </div>

        {relatedProjects.length ? (
          <section aria-labelledby="related-projects-heading" className="space-y-6 border-t border-border pt-10">
            <SectionHeader
              titleId="related-projects-heading"
              eyebrow={t("projects.relatedEyebrow")}
              title={t("projects.related")}
              description={t("projects.relatedDescription")}
              tone="work"
              link={{ href: ROUTES.PROJECTS, label: t("projects.allProjects") }}
            />
            <div className="grid grid-fill-last gap-6 sm:grid-cols-2 lg:grid-cols-3">{relatedProjects.map((related) => <ProjectCard key={related.id} project={related} />)}</div>
          </section>
        ) : null}

        {liveUrl || githubUrl ? (
          <ProjectActionBar
            targetId="project-actions"
            liveUrl={liveUrl}
            githubUrl={githubUrl}
            liveLabel={t("projects.viewLiveDemo")}
            sourceLabel={t("projects.viewSource")}
            groupLabel={t("projects.quickLinks", { title: project.title })}
          />
        ) : null}
    </article>
  );
}
