import * as React from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { LocalizedLink as Link } from "@/components/i18n/LocalizedLink";
import { ROUTES } from "@/constants/routes";
import { getBlogData } from "@/features/blog/blog-data";
import { getTranslator } from "@/i18n/server";

/** Previous (older) and next (newer) article, by publish date. */
export async function PostAdjacentNav({ slug }: { slug: string }) {
  const [{ t }, { posts }] = await Promise.all([getTranslator(), getBlogData()]);
  const index = posts.findIndex((post) => post.slug === slug);
  if (index < 0) return null;
  const previous = posts[index + 1] ?? null;
  const next = index > 0 ? posts[index - 1] : null;
  if (!previous && !next) return null;
  const card = "group flex min-h-16 min-w-0 flex-col gap-1.5 rounded-card border border-border bg-surface px-[1.125rem] py-4 transition-colors hover:border-surface-selected focus-visible:ring-2 focus-visible:ring-primary";
  return (
    <nav aria-label={t("blog.adjacentLabel")} className="grid gap-4 sm:grid-cols-2">
      {previous ? (
        <Link href={ROUTES.BLOG_DETAIL(previous.slug)} rel="prev" className={card}>
          <span className="inline-flex items-center gap-1.5 text-xs text-muted"><ArrowLeft aria-hidden="true" className="size-3.5 transition-transform group-hover:-translate-x-0.5" />{t("blog.previousPost")}</span>
          <span lang="vi" className="line-clamp-2 text-[0.9375rem] font-semibold leading-snug group-hover:text-write">{previous.title}</span>
        </Link>
      ) : <span aria-hidden="true" className="hidden sm:block" />}
      {next ? (
        <Link href={ROUTES.BLOG_DETAIL(next.slug)} rel="next" className={`${card} sm:items-end sm:text-right`}>
          <span className="inline-flex items-center gap-1.5 text-xs text-muted">{t("blog.nextPost")}<ArrowRight aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-x-0.5" /></span>
          <span lang="vi" className="line-clamp-2 text-[0.9375rem] font-semibold leading-snug group-hover:text-write">{next.title}</span>
        </Link>
      ) : null}
    </nav>
  );
}
