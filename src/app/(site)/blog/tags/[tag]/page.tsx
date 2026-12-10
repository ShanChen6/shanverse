import * as React from "react";
import { FileText } from "lucide-react";

import { EmptyState } from "@/components/common/EmptyState";
import { LocalizedLink as Link } from "@/components/i18n/LocalizedLink";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { PageContainer, PageHeader } from "@/components/layout";
import { Pagination, paginationLabels } from "@/components/layout/pagination";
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
  const totalPages = Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE));
  const page = Math.min(Math.max(Number(pageParam) || 1, 1), totalPages);
  const pagePosts = posts.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE);

  return (
    <PageContainer>
      <Breadcrumb items={[{ label: t("common.home"), href: ROUTES.HOME }, { label: t("common.blog"), href: ROUTES.BLOG }, { label: t("blog.tags"), href: ROUTES.BLOG_TAGS }, { label: name }]} />
      <PageHeader eyebrow={t("blog.tagEyebrow")} title={name} />
      <p className="-mt-2 inline-flex items-center gap-1.5 text-sm text-foreground-secondary">
        <FileText aria-hidden="true" className="size-4 text-muted" />
        {t(posts.length === 1 ? "blog.articleCountOne" : "blog.articleCountOther", { count: posts.length })}
      </p>
      {related.length ? (
        <nav aria-label={t("blog.relatedTags")} className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-sm text-muted">{t("blog.relatedTags")}</span>
          {related.map((item) => (
            <Link key={item} href={ROUTES.BLOG_TAG(fallbackSlug(item))} className="inline-flex min-h-9 items-center rounded-full border border-border bg-surface px-3 text-sm text-foreground-secondary hover:border-write/50 hover:text-foreground focus-visible:ring-2 focus-visible:ring-primary">{item}</Link>
          ))}
        </nav>
      ) : null}
      {posts.length ? (
        <>
          <div className="grid grid-fill-last gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pagePosts.map((post) => <PostCard key={post.id} post={post} />)}
          </div>
          {totalPages > 1 ? <Pagination currentPage={page} totalPages={totalPages} hrefBuilder={(next) => `${ROUTES.BLOG_TAG(decodeURIComponent(tag))}${next > 1 ? `?page=${next}` : ""}`} labels={paginationLabels(t)} className="justify-center border-t border-border pt-6" /> : null}
        </>
      ) : (
        <EmptyState illustration={<Tianwu pose="determined" className="h-auto w-full" />} note={t("mascot.emptySearching")} title={t("blog.noResults")} description={t("blog.tagNotFound")} action={<Link href={ROUTES.BLOG_TAGS} className="font-medium text-write hover:underline">{t("blog.allTags")}</Link>} />
      )}
    </PageContainer>
  );
}
