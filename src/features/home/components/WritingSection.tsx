import * as React from "react";
import { ArrowRight } from "lucide-react";

import { LocalizedLink as Link } from "@/components/i18n/LocalizedLink";
import { ROUTES } from "@/constants/routes";
import { formatDate } from "@/i18n/format";
import { getTranslator } from "@/i18n/server";
import type { Post } from "@/types/post";

/** Home "Writing": heading on the left, the newest posts as rows on the right. */
export async function WritingSection({ posts }: { posts: Post[] }) {
  if (!posts.length) return null;
  const { t, locale } = await getTranslator();

  return (
    <section aria-labelledby="home-writing-heading" className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)] lg:gap-16">
      <div className="space-y-1">
        <p className="text-gradient-eyebrow w-max text-xs font-semibold uppercase tracking-[0.08em]">{t("home.writingEyebrow")}</p>
        <h2 id="home-writing-heading" className="text-xl font-bold tracking-tight sm:text-2xl">{t("home.writingTitle")}</h2>
        <p className="text-sm text-foreground-secondary sm:text-base">{t("home.writingDescription")}</p>
        <Link href={ROUTES.BLOG} className="group !mt-4 inline-flex items-center gap-1 rounded-sm text-sm font-medium text-write focus-visible:ring-2 focus-visible:ring-primary">
          {t("home.allPosts")}
          <ArrowRight aria-hidden="true" className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
      </div>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <Link
              href={ROUTES.BLOG_DETAIL(post.slug)}
              className="group grid gap-1 border-t border-border py-4 focus-visible:ring-2 focus-visible:ring-primary sm:grid-cols-[6rem_minmax(0,1fr)_auto] sm:items-baseline sm:gap-5"
            >
              <span className="font-mono text-xs text-muted">{formatDate(post.publishedAt ?? post.createdAt, locale)}</span>
              <span className="min-w-0">
                {post.category ? <span className="text-xs font-medium text-write">{post.category}</span> : null}
                <span className="block text-lg font-semibold leading-snug transition-colors group-hover:text-write">{post.title}</span>
              </span>
              {post.readingTimeMinutes ? <span className="hidden font-mono text-xs text-muted sm:inline">{post.readingTimeMinutes} {t("common.minutesRead")}</span> : <span />}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
