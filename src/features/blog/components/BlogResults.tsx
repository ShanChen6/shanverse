"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { BookOpen } from "lucide-react";

import { EmptyState } from "@/components/common/EmptyState";
import { LocalizedLink as Link } from "@/components/i18n/LocalizedLink";
import { Pagination, paginationLabels } from "@/components/layout/pagination";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { Tianwu, TianwuShip } from "@/components/mascot/Tianwu";
import { blogHref, filterPosts, parseBlogQuery, POSTS_PER_PAGE } from "@/features/blog/blog-query";
import { buildBlogFilterOptions, resolveBlogFilterName } from "@/features/blog/blog-search";
import { BlogSearchPanel } from "@/features/blog/components/BlogSearchPanel";
import { PostsViewToggle } from "@/features/blog/components/PostsViewToggle";
import { PostCard } from "@/features/home/common/PostCard";
import { createSearchDocuments } from "@/features/search/create-search-documents";
import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/cn";
import type { NotionCategory, NotionTag } from "@/types/notion";
import type { Post } from "@/types/post";

export type BlogResultsData = { posts: Post[]; categories: NotionCategory[]; tags: NotionTag[]; hasError: boolean };

const linkClass =
  "rounded-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:ring-2 focus-visible:ring-primary";

/**
 * Search panel, Featured, Latest and pager for /blog. The page is static, so the query
 * (?q, ?category, ?page) is read in the browser; the prerendered HTML shows the unfiltered first page.
 */
export function BlogResults({ data, params = {} }: { data: BlogResultsData; params?: Record<string, string> }) {
  const { t } = useI18n();
  const query = parseBlogQuery(params);
  const categories = buildBlogFilterOptions(
    data.categories,
    data.posts.flatMap((post) => (post.category ? [post.category] : [])),
    (name) => data.posts.filter((post) => post.category?.toLowerCase() === name.toLowerCase()).length,
  );
  const tags = buildBlogFilterOptions(
    data.tags,
    data.posts.flatMap((post) => post.tags),
    (name) => data.posts.filter((post) => post.tags.some((tag) => tag.toLowerCase() === name.toLowerCase())).length,
  );
  const resolvedQuery = {
    ...query,
    category: resolveBlogFilterName(categories, query.category),
    tag: resolveBlogFilterName(tags, query.tag),
  };
  const filteredPosts = filterPosts(data.posts, resolvedQuery);
  const asSearchItem = (option: { slug: string; name: string; count: number }) => ({
    id: option.slug,
    name: option.name,
    slug: option.slug,
    description: `${option.count} ${option.count === 1 ? "article" : "articles"}`,
    icon: null,
    url: "",
  });
  const searchDocuments = createSearchDocuments({
    posts: data.posts,
    categories: categories.map(asSearchItem),
    tags: tags.map(asSearchItem),
    categoryHref: (category) => blogHref(query, { category: category.slug, page: 1 }),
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

/** Reads the query from the URL; render it inside <Suspense fallback={<BlogResults data={data} />}>. */
export function BlogResultsFromUrl({ data }: { data: BlogResultsData }) {
  const searchParams = useSearchParams();
  return <BlogResults data={data} params={Object.fromEntries(searchParams)} />;
}
