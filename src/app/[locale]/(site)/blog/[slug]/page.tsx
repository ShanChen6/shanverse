import * as React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { LocalizedLink as Link } from "@/components/i18n/LocalizedLink";
import { notFound, unstable_rethrow } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  Eye,
  Folder,
  Languages,
  RefreshCw,
  UserRound,
} from "lucide-react";
import { DetailFacts } from "@/components/layout/DetailFacts";

import { Breadcrumb } from "@/components/layout/breadcrumb";
import { ROUTES } from "@/constants/routes";
import { getBlogPost } from "@/features/blog/blog-detail-data";
import { RelatedPosts } from "@/features/blog/components/RelatedPosts";
import { ReadingProgress } from "@/features/blog/components/ReadingProgress";
import {
  BlogViewContent,
  BlogViewCount,
  BlogViewProvider,
} from "@/features/blog/components/BlogViews";
import { ArticleTableOfContents } from "@/features/blog/components/ArticleTableOfContents";
import { createTableOfContents } from "@/components/common/notion/table-of-contents";
import { SharePost } from "@/features/blog/components/SharePost";
import { PostAdjacentNav } from "@/features/blog/components/PostAdjacentNav";
import { BlogComments } from "@/features/comments/components/BlogComments";
import { calculateReadingTime } from "@/features/blog/calculate-reading-time";
import { NotionRenderer } from "@/components/common/notion/renderer";
import { formatDate } from "@/i18n/format";
import { getTranslator } from "@/i18n/server";
import { JsonLd } from "@/components/seo/JsonLd";
import { ogImagePath } from "@/config/og";
import {
  buildBlogPostCanonicalUrl,
  buildAbsoluteUrl,
  localePath,
  safeMetadataImage,
  SEO_CONFIG,
} from "@/config/seo.config";
import { defaultLocale } from "@/i18n/config";
import { FallbackCover } from "@/components/common/FallbackCover";
import { fallbackSlug } from "@/features/blog/blog-search";
import { splitReferences, splitSummary } from "@/features/blog/post-sections";
import { ReferenceList } from "@/features/blog/components/ReferenceList";

type Props = { params: Promise<{ slug: string }> };

// Each posts page is rendered on its first visit, then served from the cache and refreshed with the Notion data.
export function generateStaticParams(): Array<{ slug: string }> {
  return [];
}
function articleUrl(slug: string): string {
  return buildBlogPostCanonicalUrl(slug);
}


function sameDay(first: string | null, second: string): boolean {
  if (!first) return false;
  const a = new Date(first);
  const b = new Date(second);
  return (
    !Number.isNaN(a.getTime()) &&
    !Number.isNaN(b.getTime()) &&
    a.toISOString().slice(0, 10) === b.toISOString().slice(0, 10)
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { t } = await getTranslator();
  try {
    const post = await getBlogPost(slug);
    // Throwing here gives search bots a real 404: they wait for metadata before the page streams.
    if (!post) notFound();
    const canonical = articleUrl(post.slug);
    const image = buildAbsoluteUrl(
      ogImagePath({
        kind: "post",
        title: post.title,
        label: post.category,
        meta: post.readingTimeMinutes ? t("blog.readingTime", { minutes: post.readingTimeMinutes }) : null,
      }),
    );
    const description =
      post.excerpt.replace(/\s+/gu, " ").trim() ||
      t("metadata.articleReadOn", { title: post.title });
    return {
      title: { absolute: `${post.title} | Shanverse` },
      description,
      alternates: {
        canonical,
        languages: { "x-default": canonical },
      },
      authors: [{ name: post.authorName ?? SEO_CONFIG.author }],
      creator: post.authorName ?? SEO_CONFIG.author,
      publisher: SEO_CONFIG.siteName,
      keywords: post.tags,
      openGraph: {
        type: "article",
        url: canonical,
        siteName: SEO_CONFIG.siteName,
        locale: "vi_VN",
        title: post.title,
        description,
        images: [{ url: image, width: 1200, height: 630, alt: post.title }],
        publishedTime: post.publishedAt ?? post.createdAt,
        modifiedTime: post.updatedAt,
        authors: [post.authorName ?? SEO_CONFIG.author],
        tags: post.tags,
      },
      twitter: {
        card: "summary_large_image",
        title: post.title,
        description,
        images: [image],
      },
    };
  } catch (error) {
    unstable_rethrow(error);
    return {
      title: { absolute: t("metadata.articleFallbackTitle") },
      description: t("metadata.articleFallbackDescription"),
      robots: { index: false, follow: false },
    };
  }
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const { locale, t } = await getTranslator();
  // Same locale-aware format as the post cards.
  const displayDate = (value: string | null) =>
    (value && formatDate(value, locale)) || t("blog.unpublished");
  const post = await getBlogPost(slug);
  if (!post) notFound();

  const { summary, body } = splitSummary(post.contentBlocks ?? []);
  const { body: blocks, references } = splitReferences(body);
  const { items: toc, headingIds } = createTableOfContents(blocks);
  const publishedDate = post.publishedAt ?? post.createdAt;
  const readingMinutes = calculateReadingTime(post.content);
  const canonical = articleUrl(post.slug);
  const cover = post.coverImage ?? post.thumbnailImage;

  return (
    <BlogViewProvider slug={post.slug}>
      <div className="mx-auto max-w-page space-y-8 px-page py-6 sm:py-8">
        <ReadingProgress key={`reading-progress-${post.slug}`} />
        <article lang="vi" className="space-y-10">
          <JsonLd
            data={[
              {
                "@context": "https://schema.org",
                "@type": "BlogPosting",
                headline: post.title,
                description: post.excerpt,
                image: safeMetadataImage(
                  post.coverImage ?? post.thumbnailImage,
                ),
                datePublished: publishedDate,
                dateModified: post.updatedAt,
                author: {
                  "@type": "Person",
                  name: post.authorName ?? SEO_CONFIG.author,
                },
                publisher: { "@type": "Person", name: SEO_CONFIG.author },
                mainEntityOfPage: canonical,
                articleSection: post.category ?? undefined,
                keywords: post.tags.join(", "),
              },
              {
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "Home",
                    item: buildAbsoluteUrl(localePath(defaultLocale)),
                  },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: "Blog",
                    item: buildAbsoluteUrl(localePath(defaultLocale, "/blog")),
                  },
                  {
                    "@type": "ListItem",
                    position: 3,
                    name: post.title,
                    item: canonical,
                  },
                ],
              },
            ]}
          />
          <div className="grid items-center gap-8 min-[90rem]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] min-[90rem]:gap-12">
          <header className="min-w-0 space-y-6">
            <Breadcrumb
              items={[
                { label: t("common.home"), href: ROUTES.HOME },
                { label: t("common.blog"), href: ROUTES.BLOG },
                { label: post.title },
              ]}
            />
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                {post.category ? (
                  <Link href={`${ROUTES.BLOG}?category=${encodeURIComponent(fallbackSlug(post.category))}`} className="inline-flex min-h-7 items-center rounded-full border border-write/35 bg-write/10 px-3 text-xs font-semibold text-write transition-colors hover:bg-write/15 focus-visible:ring-2 focus-visible:ring-primary">{post.category}</Link>
                ) : null}
                {locale === "en" ? (
                  <span className="inline-flex min-h-7 items-center gap-1.5 rounded-full px-1 text-xs text-muted">
                    <Languages aria-hidden="true" className="size-3.5" />
                    {t("blog.writtenInVietnamese")}
                  </span>
                ) : null}
              </div>
              <h1 className="text-balance text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                {post.title}
              </h1>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-foreground-secondary">
                <span className="inline-flex items-center gap-2">
                  <Image src="/logo/logo_shanverse.png" alt="" width={24} height={24} className="size-6 rounded-full object-contain" />
                  <span className="font-medium text-foreground">{post.authorName ?? "Shanverse"}</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <CalendarDays aria-hidden="true" className="size-4" />
                  <time dateTime={publishedDate}>
                    {displayDate(publishedDate)}
                  </time>
                </span>
                {!sameDay(publishedDate, post.updatedAt) ? (
                  <span className="inline-flex items-center gap-2">
                    <RefreshCw aria-hidden="true" className="size-4" />
                    {t("common.updatedLabel")}{" "}
                    <time dateTime={post.updatedAt}>
                      {displayDate(post.updatedAt)}
                    </time>
                  </span>
                ) : null}
                <span className="inline-flex items-center gap-2">
                  <Clock aria-hidden="true" className="size-4" />
                  {t("blog.readingTime", { minutes: readingMinutes })}
                </span>
                <BlogViewCount />
              </div>
              {post.tags.length ? (
                <ul aria-label={t("blog.articleTags")} className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <li key={tag}>
                      <Link href={ROUTES.BLOG_TAG(fallbackSlug(tag))} className="inline-flex min-h-8 items-center rounded-full border border-border bg-surface px-3 text-xs text-foreground-secondary transition-colors hover:border-write/50 hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary">{tag}</Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </header>

          {cover ? (
            <figure className="media-depth relative aspect-[2/1] overflow-hidden rounded-panel border border-border bg-surface lg:aspect-[3.2/1] min-[90rem]:aspect-[16/10]">
              <Image
                src={cover}
                alt={`Cover image for ${post.title}`}
                fill
                priority
                unoptimized
                sizes="(min-width: 1024px) 1600px, 100vw"
                className="object-cover"
              />
            </figure>
          ) : (
            <div className="media-depth overflow-hidden rounded-panel border border-border">
              <FallbackCover kind="write" title={post.title} label={post.category ?? undefined} meta={displayDate(publishedDate)} className="aspect-[2/1] lg:aspect-[3.2/1] min-[90rem]:aspect-[16/10] [&>span:nth-of-type(2)]:sm:text-3xl" />
            </div>
          )}
          </div>
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,720px)_280px] lg:justify-between lg:gap-[clamp(2rem,5vw,4.5rem)] min-[90rem]:grid-cols-[240px_minmax(0,720px)_280px]">
            <DetailFacts
              label={post.title}
              back={{ href: ROUTES.BLOG, label: t("blog.allArticles") }}
              accentClassName="text-write"
              facts={[
                { icon: UserRound, label: t("blog.writtenBy"), value: post.authorName ?? "Shanverse" },
                { icon: CalendarDays, label: t("blog.factPublished"), value: <time dateTime={publishedDate}>{displayDate(publishedDate)}</time> },
                ...(!sameDay(publishedDate, post.updatedAt) ? [{ icon: RefreshCw, label: t("common.updatedLabel"), value: <time dateTime={post.updatedAt}>{displayDate(post.updatedAt)}</time> }] : []),
                { icon: Clock, label: t("blog.factReadingTime"), value: t("blog.readingTime", { minutes: readingMinutes }) },
                { icon: Eye, label: t("blog.factViews"), value: <BlogViewCount compact /> },
                ...(post.category ? [{ icon: Folder, label: t("blog.factCategory"), value: <Link href={`${ROUTES.BLOG}?category=${encodeURIComponent(fallbackSlug(post.category))}`} className="hover:text-write focus-visible:ring-2 focus-visible:ring-primary">{post.category}</Link> }] : []),
              ]}
              sections={[
                post.tags.length > 0 && {
                  title: t("blog.tags"),
                  content: (
                    <ul className="flex flex-wrap gap-1.5">
                      {post.tags.map((tag) => (
                        <li key={tag}><Link href={ROUTES.BLOG_TAG(fallbackSlug(tag))} className="inline-flex min-h-7 items-center rounded-full border border-border bg-surface-elevated px-2.5 text-xs text-foreground-secondary transition-colors hover:border-write/50 hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary">{tag}</Link></li>
                      ))}
                    </ul>
                  ),
                },
                {
                  content: (
                    <div className="[&>div>span:first-child]:w-full [&>div>span:first-child]:pb-1.5 [&>div>span:first-child]:text-xs">
                      <SharePost title={post.title} description={post.excerpt} canonicalUrl={canonical} slug={post.slug} />
                    </div>
                  ),
                },
              ]}
            />
            <div className="min-w-0 space-y-10">
            <BlogViewContent>
              {summary || post.excerpt ? (
                <aside aria-label={t("blog.summary")} className="relative mb-8 overflow-hidden rounded-card border border-border bg-surface py-4 pl-6 pr-5">
                  <span aria-hidden="true" className="bg-gradient-deep absolute inset-y-0 left-0 w-1" />
                  <p className="text-gradient-eyebrow mb-1 w-max text-xs font-semibold uppercase tracking-[0.08em]">{t("blog.summary")}</p>
                  {summary ? (
                    <NotionRenderer blocks={[{ ...summary, type: "paragraph", children: [] }, ...summary.children]} headingIds={headingIds} articleTitle={post.title} locale={locale === "en" ? "en" : "vi"} lightbox={false} />
                  ) : (
                    <p className="leading-8 text-foreground-secondary">{post.excerpt}</p>
                  )}
                </aside>
              ) : null}
              {blocks.length ? (
                <NotionRenderer
                  blocks={blocks}
                  headingIds={headingIds}
                  articleTitle={post.title}
                  locale={locale === "en" ? "en" : "vi"}
                />
              ) : (
                <p className="rounded-card border border-border bg-surface shadow-card p-6 text-foreground-secondary">
                  This article does not have any content yet.
                </p>
              )}
              {references.length ? <ReferenceList title={t("blog.references")} items={references} /> : null}
            </BlogViewContent>
          <footer className="space-y-7">
            <div className="flex flex-wrap items-center justify-between gap-4 border-y border-border py-3 min-[90rem]:hidden">
              <SharePost
                title={post.title}
                description={post.excerpt}
                canonicalUrl={canonical}
                slug={post.slug}
              />
              <Link
                href={ROUTES.BLOG}
                className="tap-area inline-flex items-center gap-1.5 rounded-control text-sm font-semibold text-write focus-visible:ring-2 focus-visible:ring-primary"
              >
                <ArrowLeft aria-hidden="true" className="size-4" />
                {t("blog.allArticles")}
              </Link>
            </div>
            <section
              aria-labelledby="author-heading"
              className="grid gap-[1.125rem] rounded-panel border border-transparent p-[1.375rem] [background:linear-gradient(var(--surface),var(--surface))_padding-box,var(--gradient-deep)_border-box] sm:grid-cols-[72px_minmax(0,1fr)]"
            >
              <Image src="/logo/logo_shanverse.png" alt="" width={72} height={72} className="size-[72px] shrink-0 rounded-full border border-border bg-surface-elevated object-contain p-2.5" />
              <div>
                <p className="text-[0.8125rem] text-muted">{t("blog.writtenBy")}</p>
                <h2 id="author-heading" className="mb-1.5 mt-0.5 text-xl font-semibold">
                  {post.authorName ?? "Shanverse"}
                </h2>
                <p className="text-[0.9375rem] leading-6 text-foreground-secondary">{t("blog.authorBio")}</p>
                <div className="mt-3.5 flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated px-3 py-1 text-xs font-medium text-foreground-secondary">
                    <span aria-hidden="true" className="size-2 rounded-full bg-success" />
                    {t("footer.availability")}
                  </span>
                  <Link href={ROUTES.CONTACT} className="bg-gradient-active inline-flex min-h-11 shrink-0 items-center justify-center rounded-control px-5 text-sm font-semibold text-white hover:opacity-95 focus-visible:ring-2 focus-visible:ring-primary">
                    {t("blog.workWithMe")}
                  </Link>
                </div>
              </div>
            </section>
            <PostAdjacentNav slug={post.slug} />
          </footer>
            </div>
            {toc.length >= 2 ? (
              <ArticleTableOfContents
                items={toc}
                label={t("blog.onThisPage")}
                mobileLabel={t("blog.toc")}
              />
            ) : null}
          </div>

        </article>
        <RelatedPosts currentPost={post} />
        <BlogComments key={`comments-${post.slug}`} />
      </div>
    </BlogViewProvider>
  );
}
