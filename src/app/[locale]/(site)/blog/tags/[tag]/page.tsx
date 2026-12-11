import * as React from "react";
import { Suspense } from "react";
import { ArrowRight, FileText, Languages } from "lucide-react";

import { EmptyState } from "@/components/common/EmptyState";
import { LocalizedLink as Link } from "@/components/i18n/LocalizedLink";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { PageContainer, PageHeader } from "@/components/layout";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { Tianwu } from "@/components/mascot/Tianwu";
import { buildPageMetadata } from "@/config/seo.config";
import { ROUTES } from "@/constants/routes";
import { getBlogData } from "@/features/blog/blog-data";
import { fallbackSlug, resolveBlogFilterName } from "@/features/blog/blog-search";
import { relatedTags, tagOptions } from "@/features/blog/blog-tags";
import { normalizeSearchText } from "@/features/search/search-text";
import { TagPostsGrid, TagPostsGridFromUrl } from "@/features/blog/components/TagPostsGrid";
import { getTranslator } from "@/i18n/server";

type Props = { params: Promise<{ tag: string }> };

// Every tag page is built ahead of time from the cached post list; new tags render on first visit.
export async function generateStaticParams() {
  const data = await getBlogData();
  return tagOptions(data.tags, data.posts).map((option) => ({ tag: option.slug }));
}

async function resolveTag(param: string) {
  const data = await getBlogData();
  const name = resolveBlogFilterName(tagOptions(data.tags, data.posts), decodeURIComponent(param));
  const posts = data.posts.filter((post) => post.tags.some((tag) => normalizeSearchText(tag) === normalizeSearchText(name)));
  return { data, name, posts };
}

export async function generateMetadata({ params }: Props) {
  const { tag } = await params;
  const { locale, t } = await getTranslator();
  const { name, posts } = await resolveTag(tag);
  const metadata = buildPageMetadata({ locale, path: ROUTES.BLOG_TAG(decodeURIComponent(tag)), title: name, description: `${t("blog.tagDescription", { tag: name })} ${t(posts.length === 1 ? "blog.articleCountOne" : "blog.articleCountOther", { count: posts.length })}.`, blogOnly: true });
  return posts.length ? metadata : { ...metadata, robots: { index: false, follow: true } };
}

export default async function BlogTagPage({ params }: Props) {
  const [{ tag }, { t }] = await Promise.all([params, getTranslator()]);
  const { data, name, posts } = await resolveTag(tag);
  const related = relatedTags(name, data.posts);
  // How many of this tag's articles also carry each related tag.
  const counts = new Map<string, number>();
  for (const post of posts) for (const other of post.tags) counts.set(normalizeSearchText(other), (counts.get(normalizeSearchText(other)) ?? 0) + 1);

  return (
    <PageContainer>
      <Breadcrumb items={[{ label: t("common.home"), href: ROUTES.HOME }, { label: t("common.blog"), href: ROUTES.BLOG }, { label: t("blog.tags"), href: ROUTES.BLOG_TAGS }, { label: name }]} />
      <div className="space-y-4">
        <PageHeader eyebrow={t("blog.tagEyebrow")} title={name} description={t("blog.tagDescription", { tag: name })} />
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted">
          <li className="inline-flex items-center gap-1.5"><FileText aria-hidden="true" className="size-[15px]" />{t(posts.length === 1 ? "blog.articleCountOne" : "blog.articleCountOther", { count: posts.length })}</li>
          <li className="inline-flex items-center gap-1.5"><Languages aria-hidden="true" className="size-[15px]" />{t("blog.writtenInVietnamese")}</li>
          <li><Link href={ROUTES.BLOG} className="group inline-flex items-center gap-1 rounded-sm font-medium text-write focus-visible:ring-2 focus-visible:ring-primary">{t("blog.allArticles")}<ArrowRight aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-x-0.5" /></Link></li>
        </ul>
      </div>
      {related.length ? (
        <section aria-labelledby="tag-related-heading" className="space-y-5">
          <SectionHeader titleId="tag-related-heading" eyebrow={t("blog.tagRelatedEyebrow")} title={t("blog.tagRelatedTitle")} description={t("blog.tagRelatedDescription")} />
          <ul className="flex flex-wrap gap-2">
            {related.map((item) => (
              <li key={item}>
                <Link href={ROUTES.BLOG_TAG(fallbackSlug(item))} className="inline-flex min-h-9 items-center gap-2 rounded-full border border-border px-3.5 text-sm text-foreground-secondary transition-colors hover:border-write/50 hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary">
                  {item}
                  {counts.get(normalizeSearchText(item)) ? <span className="text-xs tabular-nums text-muted">{counts.get(normalizeSearchText(item))}</span> : null}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      {posts.length ? (
        <section aria-labelledby="tag-posts-heading" className="space-y-6">
          <SectionHeader titleId="tag-posts-heading" eyebrow={t("blog.latestEyebrow")} title={t("blog.tagPostsTitle")} description={t("blog.tagPostsDescription")} />
          <Suspense fallback={<TagPostsGrid posts={posts} tag={decodeURIComponent(tag)} />}>
            <TagPostsGridFromUrl posts={posts} tag={decodeURIComponent(tag)} />
          </Suspense>
        </section>
      ) : (
        <EmptyState illustration={<Tianwu pose="determined" className="h-auto w-full" />} note={t("mascot.emptySearching")} title={t("blog.noResults")} description={t("blog.tagNotFound")} action={<Link href={ROUTES.BLOG_TAGS} className="font-medium text-write hover:underline">{t("blog.allTags")}</Link>} />
      )}
    </PageContainer>
  );
}
