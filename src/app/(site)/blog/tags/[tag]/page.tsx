import * as React from "react";
import { ArrowRight, FileText, Languages } from "lucide-react";

import { EmptyState } from "@/components/common/EmptyState";
import { LocalizedLink as Link } from "@/components/i18n/LocalizedLink";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { PageContainer, PageHeader } from "@/components/layout";
import { Pagination, paginationLabels } from "@/components/layout/pagination";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { Tianwu } from "@/components/mascot/Tianwu";
import { buildPageMetadata } from "@/config/seo.config";
import { ROUTES } from "@/constants/routes";
import { getBlogData } from "@/features/blog/blog-data";
import { POSTS_PER_PAGE } from "@/features/blog/blog-query";
import { fallbackSlug, resolveBlogFilterName } from "@/features/blog/blog-search";
import { relatedTags, tagOptions } from "@/features/blog/blog-tags";
import { normalizeSearchText } from "@/features/search/search-text";
import { PostCard } from "@/features/home/common/PostCard";
import { getTranslator } from "@/i18n/server";

type Props = { params: Promise<{ tag: string }>; searchParams: Promise<{ page?: string }> };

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
  const metadata = buildPageMetadata({ locale, path: ROUTES.BLOG_TAG(decodeURIComponent(tag)), title: name, description: t(posts.length === 1 ? "blog.articleCountOne" : "blog.articleCountOther", { count: posts.length }), blogOnly: true });
  return posts.length ? metadata : { ...metadata, robots: { index: false, follow: true } };
}

export default async function BlogTagPage({ params, searchParams }: Props) {
  const [{ tag }, { page: pageParam }, { t }] = await Promise.all([params, searchParams, getTranslator()]);
  const { data, name, posts } = await resolveTag(tag);
  const related = relatedTags(name, data.posts);
  // How many of this tag's articles also carry each related tag.
  const counts = new Map<string, number>();
  for (const post of posts) for (const other of post.tags) counts.set(normalizeSearchText(other), (counts.get(normalizeSearchText(other)) ?? 0) + 1);
  const totalPages = Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE));
  const page = Math.min(Math.max(Number(pageParam) || 1, 1), totalPages);
  const pagePosts = posts.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE);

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
          <div className="grid grid-fill-last gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pagePosts.map((post) => <PostCard key={post.id} post={post} />)}
          </div>
          {totalPages > 1 ? <Pagination currentPage={page} totalPages={totalPages} hrefBuilder={(next) => `${ROUTES.BLOG_TAG(decodeURIComponent(tag))}${next > 1 ? `?page=${next}` : ""}`} labels={paginationLabels(t)} className="justify-center border-t border-border pt-6" /> : null}
        </section>
      ) : (
        <EmptyState illustration={<Tianwu pose="determined" className="h-auto w-full" />} note={t("mascot.emptySearching")} title={t("blog.noResults")} description={t("blog.tagNotFound")} action={<Link href={ROUTES.BLOG_TAGS} className="font-medium text-write hover:underline">{t("blog.allTags")}</Link>} />
      )}
    </PageContainer>
  );
}
