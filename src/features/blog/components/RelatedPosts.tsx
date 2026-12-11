import * as React from "react";

import { SectionHeader } from "@/components/layout/SectionHeader";
import { getCachedBlogPosts } from "@/features/blog/blog-data";
import { getRelatedPosts } from "@/features/blog/related-posts";
import { PostCard } from "@/features/home/common/PostCard";
import { getTranslator } from "@/i18n/server";
import { ROUTES } from "@/constants/routes";
import type { Post } from "@/types/post";

export async function RelatedPosts({ currentPost }: { currentPost: Post }) {
  const [{ t }, posts] = await Promise.all([
    getTranslator(),
    getCachedBlogPosts().catch(() => [] as Post[]),
  ]);
  const relatedPosts = getRelatedPosts(currentPost, posts, 3);
  if (relatedPosts.length === 0) return null;
  return <section aria-labelledby="related-posts-heading" className="mx-auto max-w-page space-y-6 border-t border-border pt-10"><SectionHeader titleId="related-posts-heading" eyebrow={t("blog.relatedEyebrow")} title={t("blog.relatedPosts")} description={t("blog.relatedPostsDescription")} tone="write" link={{ href: ROUTES.BLOG, label: t("blog.allArticles") }} /><div className="grid grid-fill-last gap-6 sm:grid-cols-2 lg:grid-cols-3">{relatedPosts.map((post) => <PostCard key={post.id} post={post} />)}</div></section>;
}
