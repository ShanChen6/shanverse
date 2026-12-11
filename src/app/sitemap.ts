import type { MetadataRoute } from "next";

import { getBlogData } from "@/features/blog/blog-data";
import { tagOptions } from "@/features/blog/blog-tags";
import { GAMES } from "@/features/games/games.config";
import { getProjectData } from "@/features/projects/project-data";
import { buildAbsoluteUrl, buildBlogPostCanonicalUrl, localePath } from "@/config/seo.config";
import { defaultLocale, enabledLocales } from "@/i18n/config";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Game pages come from the games registry, so a new game is listed without touching this file.
  const staticPaths = ["", "/projects", "/games", ...GAMES.map((game) => `/games/${game.slug}`), "/about", "/contact"];
  const entries: MetadataRoute.Sitemap = staticPaths.flatMap((path) =>
    enabledLocales.map((locale) => ({
      url: buildAbsoluteUrl(`/${locale}${path}`),
      changeFrequency: path === "" ? "weekly" : "monthly",
      priority: path === "" ? 1 : 0.8,
    })),
  );
  entries.push({ url: buildAbsoluteUrl(localePath(defaultLocale, "/blog")), changeFrequency: "weekly", priority: 0.8 });

  const [blog, projects] = await Promise.all([
    getBlogData().catch(() => null),
    getProjectData().catch(() => null),
  ]);

  for (const post of blog?.posts ?? []) {
    entries.push({
      url: buildBlogPostCanonicalUrl(post.slug),
      lastModified: post.updatedAt,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }
  if (blog) {
    entries.push({ url: buildAbsoluteUrl(localePath(defaultLocale, "/blog/tags")), changeFrequency: "weekly", priority: 0.5 });
    for (const tag of tagOptions(blog.tags, blog.posts)) {
      entries.push({ url: buildAbsoluteUrl(localePath(defaultLocale, `/blog/tags/${encodeURIComponent(tag.slug)}`)), changeFrequency: "weekly", priority: 0.4 });
    }
  }
  for (const project of projects?.projects ?? []) {
    for (const locale of enabledLocales) {
      entries.push({
        url: buildAbsoluteUrl(`/${locale}/projects/${encodeURIComponent(project.slug)}`),
        lastModified: project.updatedAt,
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }
  }
  return entries;
}
