"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";

import { Pagination, paginationLabels } from "@/components/layout/pagination";
import { ROUTES } from "@/constants/routes";
import { POSTS_PER_PAGE } from "@/features/blog/blog-query";
import { PostCard } from "@/features/home/common/PostCard";
import { useI18n } from "@/i18n/client";
import type { Post } from "@/types/post";

/** A tag's post grid and pager. The tag page is static, so ?page is read in the browser. */
export function TagPostsGrid({ posts, tag, page: pageParam = 1 }: { posts: Post[]; tag: string; page?: number }) {
  const { t } = useI18n();
  const totalPages = Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE));
  const page = Math.min(Math.max(pageParam || 1, 1), totalPages);
  const pagePosts = posts.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE);
  return (
    <>
      <div className="grid grid-fill-last gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {pagePosts.map((post) => <PostCard key={post.id} post={post} />)}
      </div>
      {totalPages > 1 ? <Pagination currentPage={page} totalPages={totalPages} hrefBuilder={(next) => `${ROUTES.BLOG_TAG(tag)}${next > 1 ? `?page=${next}` : ""}`} labels={paginationLabels(t)} className="justify-center border-t border-border pt-6" /> : null}
    </>
  );
}

/** Reads ?page from the URL; render it inside <Suspense fallback={<TagPostsGrid ... />}>. */
export function TagPostsGridFromUrl(props: { posts: Post[]; tag: string }) {
  const page = Number(useSearchParams().get("page")) || 1;
  return <TagPostsGrid {...props} page={page} />;
}
