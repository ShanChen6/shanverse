import * as React from "react";
import { Suspense } from "react";
import { PageContainer, PageHeader } from "@/components/layout";
import { LocalizedLink as Link } from "@/components/i18n/LocalizedLink";
import { BookOpen, FileText, Languages } from "lucide-react";
import { permanentRedirect } from "next/navigation";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { localizeHref } from "@/i18n/config";

import { EmptyState } from "@/components/common/EmptyState";
import { Tianwu, TianwuShip } from "@/components/mascot/Tianwu";
import { Breadcrumb } from "@/components/layout/breadcrumb";
import { Pagination, paginationLabels } from "@/components/layout/pagination";
import { ROUTES } from "@/constants/routes";
import { getBlogData } from "@/features/blog/blog-data";
import {
  blogHref,
  filterPosts,
  parseBlogQuery,
  POSTS_PER_PAGE,
  type BlogSearchParams,
} from "@/features/blog/blog-query";
import {
  buildBlogFilterOptions,
  resolveBlogFilterName,
} from "@/features/blog/blog-search";
import { createSearchDocuments } from "@/features/search/create-search-documents";
import { BlogSearchPanel } from "@/features/blog/components/BlogSearchPanel";
import { PostCard } from "@/features/home/common/PostCard";
import { PostsViewToggle } from "@/features/blog/components/PostsViewToggle";
import { cn } from "@/lib/cn";
import { getTranslator } from "@/i18n/server";
import type { Translate } from "@/i18n/messages";
import { BlogDataSkeleton } from "@/components/common/PageSkeletons";
import { buildAbsoluteUrl, buildPageMetadata, SEO_CONFIG } from "@/config/seo.config";
import { JsonLd } from "@/components/seo/JsonLd";

export async function generateMetadata({ searchParams }: { searchParams: Promise<BlogSearchParams> }) {
  const { locale, t } = await getTranslator();
  const query = parseBlogQuery(await searchParams);
  const metadata = buildPageMetadata({ locale, path: "/blog", title: t("metadata.blogTitle"), description: t("metadata.blogDescription"), keywords: ["frontend", "backend", "system design", "software engineering"], blogOnly: true });
  return { ...metadata, robots: query.q || query.category || query.tag || query.page > 1 ? { index: false, follow: true } : metadata.robots };
}

const linkClass =
  "rounded-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-primary";

async function BlogDataSection({ query, t }: { query: ReturnType<typeof parseBlogQuery>; t: Translate }) {
  const data = await getBlogData();
  const categories = buildBlogFilterOptions(
    data.categories,
    data.posts.flatMap((post) => (post.category ? [post.category] : [])),
    (name) =>
      data.posts.filter(
        (post) => post.category?.toLowerCase() === name.toLowerCase(),
      ).length,
  );
  const tags = buildBlogFilterOptions(
    data.tags,
    data.posts.flatMap((post) => post.tags),
    (name) =>
      data.posts.filter((post) =>
        post.tags.some((tag) => tag.toLowerCase() === name.toLowerCase()),
      ).length,
  );
  const resolvedQuery = {
    ...query,
    category: resolveBlogFilterName(categories, query.category),
    tag: resolveBlogFilterName(tags, query.tag),
  };
  const filteredPosts = filterPosts(data.posts, resolvedQuery);
  const searchCategories = categories.map((category) => ({
    id: category.slug,
    name: category.name,
    slug: category.slug,
    description: `${category.count} ${category.count === 1 ? "article" : "articles"}`,
    icon: null,
    url: "",
  }));
  const searchTags = tags.map((tag) => ({
    id: tag.slug,
    name: tag.name,
    slug: tag.slug,
    description: `${tag.count} ${tag.count === 1 ? "article" : "articles"}`,
    icon: null,
    url: "",
  }));
  const searchDocuments = createSearchDocuments({
    posts: data.posts,
    categories: searchCategories,
    tags: searchTags,
    categoryHref: (category) =>
      blogHref(query, { category: category.slug, page: 1 }),
    tagHref: (tag) => blogHref(query, { tag: tag.slug, page: 1 }),
  });
  const hasFilters = Boolean(query.q || query.category || query.tag);
  // Featured = the 3 newest posts ticked Featured in Notion; never backfilled with other posts.
  // Shown only on the unfiltered first page, and kept out of the latest grid so no post appears twice.
  const featuredPosts = data.posts.filter((post) => post.featured).slice(0, 3);
  const featuredIds = new Set(featuredPosts.map((post) => post.id));
  const listPosts = hasFilters ? filteredPosts : filteredPosts.filter((post) => !featuredIds.has(post.id));
  const totalPages = Math.max(1, Math.ceil(listPosts.length / POSTS_PER_PAGE));
  const currentPage = Math.min(query.page, totalPages);
  const pagePosts = listPosts.slice((currentPage - 1) * POSTS_PER_PAGE, currentPage * POSTS_PER_PAGE);
  const showFeatured = !hasFilters && currentPage === 1 && featuredPosts.length > 0;
  const [leadPost, ...sidePosts] = featuredPosts;

  return (
    <>
      <BlogSearchPanel query={query} categories={categories} documents={searchDocuments} totalPosts={data.posts.length} />
      {data.hasError ? (
        <section role="status" className="rounded-card border border-border bg-surface px-6 py-16 text-center shadow-card">
          <BookOpen aria-hidden="true" className="mx-auto mb-4 size-9 text-write" />
          <h2 className="text-2xl font-semibold">The garden is taking a little break</h2>
          <p className="mx-auto mb-6 mt-3 max-w-lg text-foreground-secondary">We couldn&apos;t load the articles right now. Please try again in a moment.</p>
          <Link href={blogHref(query)} className={linkClass}>{t("common.retry")}</Link>
        </section>
      ) : (
        <>
          {showFeatured ? (
            <section aria-labelledby="featured-heading" className="space-y-6">
              <SectionHeader titleId="featured-heading" eyebrow={t("blog.featuredEyebrow")} title={t("blog.featured")} description={t("blog.featuredDescription")} />
              <div className={cn("grid gap-6", sidePosts.length && "lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]")}>
                <PostCard post={leadPost} variant="lead" />
                {sidePosts.length ? (
                  <div className="grid gap-6 sm:grid-cols-2 lg:auto-rows-fr lg:grid-cols-1">
                    {sidePosts.map((post) => <PostCard key={post.id} post={post} variant="side" />)}
                  </div>
                ) : null}
              </div>
            </section>
          ) : null}

          <section aria-labelledby="latest-heading" className="space-y-6">
            {hasFilters ? (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 id="latest-heading" role="status" className="text-xl font-bold tracking-tight">
                  {query.q
                    ? t(filteredPosts.length === 1 ? "blog.resultsForOne" : "blog.resultsForOther", { count: filteredPosts.length, query: query.q })
                    : t(filteredPosts.length === 1 ? "blog.articleCountOne" : "blog.articleCountOther", { count: filteredPosts.length })}
                </h2>
                <Link href="/blog" className={linkClass}>{t("blog.clearFilters")}</Link>
              </div>
            ) : (
              <SectionHeader titleId="latest-heading" eyebrow={t("blog.latestEyebrow")} title={t("blog.latest")} description={t("blog.latestDescription")} action={filteredPosts.length ? <PostsViewToggle targetId="latest-posts" /> : null} />
            )}

            {filteredPosts.length === 0 ? (
              <EmptyState
                illustration={data.posts.length === 0 ? <TianwuShip className="h-auto w-full" /> : <Tianwu pose="determined" className="h-auto w-full" />}
                note={data.posts.length === 0 ? t("mascot.emptyComing") : t("mascot.emptySearching")}
                title={data.posts.length === 0 ? t("blog.emptyNoneTitle") : t("blog.noResults")}
                description={data.posts.length === 0 ? t("blog.emptyNoneDescription") : query.q ? t("blog.emptyNoMatchQuery", { query: query.q }) : t("blog.emptyNoMatchFilters")}
                action={hasFilters ? (
                  <>
                    {query.q ? <Link href={blogHref(query, { q: "", page: 1 })} className={linkClass}>{t("blog.clearSearch")}</Link> : null}
                    {query.category ? <Link href={blogHref(query, { category: "", page: 1 })} className={linkClass}>{t("blog.clearFilters")}</Link> : null}
                  </>
                ) : undefined}
              />
            ) : (
              <div id="latest-posts" data-view="grid" className="grid grid-fill-last gap-4 sm:grid-cols-2 lg:grid-cols-3 data-[view=list]:grid-cols-1 data-[view=list]:gap-0 data-[view=list]:border-t data-[view=list]:border-border">
                {pagePosts.map((post) => <PostCard key={post.id} post={post} />)}
              </div>
            )}

            {totalPages > 1 ? (
              <Pagination currentPage={currentPage} totalPages={totalPages} hrefBuilder={(page) => blogHref(query, { page })} labels={paginationLabels(t)} className="justify-center border-t border-border pt-6" />
            ) : null}
          </section>
        </>
      )}
    </>
  );
}

async function BlogMeta() {
  const [{ t }, data] = await Promise.all([getTranslator(), getBlogData()]);
  const count = data.posts.length;
  return (
    <ul className="-mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-foreground-secondary">
      {count ? <li className="inline-flex items-center gap-1.5"><FileText aria-hidden="true" className="size-4 text-muted" />{t(count === 1 ? "blog.articleCountOne" : "blog.articleCountOther", { count })}</li> : null}
      <li className="inline-flex items-center gap-1.5"><Languages aria-hidden="true" className="size-4 text-muted" />{t("blog.writtenInVietnamese")}</li>
    </ul>
  );
}

export default async function BlogPage({ searchParams }: { searchParams: Promise<BlogSearchParams> }) {
  const query = parseBlogQuery(await searchParams);
  const { locale, t } = await getTranslator();
  // Tags have their own pages now; keep old /blog?tag= links working.
  if (query.tag) permanentRedirect(localizeHref(ROUTES.BLOG_TAG(query.tag), locale));
  return <PageContainer>
    <JsonLd data={{ "@context": "https://schema.org", "@type": "Blog", name: "Shanverse Blog", description: t("metadata.blogDescription"), url: buildAbsoluteUrl(`/${locale}/blog`), inLanguage: "vi-VN", author: { "@type": "Person", name: SEO_CONFIG.author }, publisher: { "@type": "Person", name: SEO_CONFIG.author } }} />
    <Breadcrumb items={[{ label: t("common.home"), href: ROUTES.HOME }, { label: t("common.blog") }]} />
    <PageHeader eyebrow={t("blog.pageEyebrow")} title={t("blog.title")} description={t("blog.description")} />
    <Suspense fallback={null}><BlogMeta /></Suspense>
    <Suspense fallback={<BlogDataSkeleton label={t("common.loadingArticles")} />}><BlogDataSection query={query} t={t} /></Suspense>
  </PageContainer>;
}
