import "server-only";

import * as React from "react";

import { getCachedBlogPosts } from "@/features/blog/blog-data";
import { publishedPosts } from "@/features/blog/blog-query";
import { Footer } from "./Footer";

/** The footer with its Writing column filled from the blog: the three biggest categories. */
export async function SiteFooter() {
  const posts = await getCachedBlogPosts().then(publishedPosts).catch(() => []);
  const counts = new Map<string, number>();
  for (const post of posts) if (post.category) counts.set(post.category, (counts.get(post.category) ?? 0) + 1);
  const categories = [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 3).map(([name]) => name);
  return <Footer categories={categories} />;
}
