"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowRight, CalendarDays, Clock } from "lucide-react";

import { FallbackCover } from "@/components/common/FallbackCover";
import { LocalizedLink as Link } from "@/components/i18n/LocalizedLink";
import { ROUTES } from "@/constants/routes";
import { TagChips } from "@/features/blog/components/TagChips";
import { formatDate } from "@/i18n/format";
import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/cn";
import { safeImageSource } from "@/lib/notion-media";
import type { Post } from "@/types/post";

interface PostCardProps {
  post: Post;
  /** lead = the large Featured card; side = the smaller Featured cards next to it. */
  variant?: "default" | "lead" | "side" | "featured";
}

/** Blog post card: real image or a designed writing cover, author first, max three tags, accent link. */
export function PostCard({ post, variant = "default" }: PostCardProps) {
  const { locale, t } = useI18n();
  const image = safeImageSource(post.thumbnailImage) ?? safeImageSource(post.coverImage);
  const dateValue = [post.publishedAt, post.createdAt].find((value) => value && !Number.isNaN(new Date(value).getTime())) ?? null;
  const date = dateValue ? formatDate(dateValue, locale) : "";
  const minutes = Number.isInteger(post.readingTimeMinutes) && (post.readingTimeMinutes ?? 0) > 0 ? post.readingTimeMinutes : null;
  const href = ROUTES.BLOG_DETAIL(post.slug);
  const lead = variant === "lead" || variant === "featured";
  const side = variant === "side";
  const meta = (
    <>
      <span className="inline-flex min-w-0 items-center gap-1.5">
        <Image src="/logo/logo_shanverse.png" alt="" width={20} height={20} className="size-5 shrink-0 rounded-full object-contain" />
        <span className="truncate font-medium text-foreground">{post.authorName?.trim() || "Shanverse"}</span>
      </span>
      {date ? <span className="inline-flex items-center gap-1.5"><CalendarDays aria-hidden="true" className="size-3.5" /><time dateTime={dateValue ?? undefined}>{date}</time></span> : null}
      {minutes && !side ? <span className="inline-flex items-center gap-1.5"><Clock aria-hidden="true" className="size-3.5" />{t("blog.readingTime", { minutes })}</span> : null}
    </>
  );

  return (
    <article
      aria-label={post.title}
      className={cn(
        "group relative flex h-full min-w-0 flex-col overflow-hidden rounded-card border border-border bg-surface transition-colors hover:border-write/40",
        // List view (Latest articles toggle): a plain row with a framed thumbnail on the left.
        "in-data-[view=list]:flex-row in-data-[view=list]:gap-4 in-data-[view=list]:rounded-none in-data-[view=list]:border-0 in-data-[view=list]:border-b in-data-[view=list]:bg-transparent in-data-[view=list]:py-5 sm:in-data-[view=list]:gap-5",
      )}
    >
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden="true"
        data-card-media
        className={cn(
          "relative block overflow-hidden border-b border-border",
          // Lead: a wide 2:1 image. Side: the image fills what the text leaves, so both side cards match the lead's height.
          lead ? "aspect-[2/1] shrink-0" : side ? "aspect-[16/9] lg:aspect-auto lg:min-h-44 lg:flex-1" : "aspect-video shrink-0 in-data-[view=list]:w-28 in-data-[view=list]:self-start in-data-[view=list]:rounded-card in-data-[view=list]:border sm:in-data-[view=list]:w-56",
        )}
      >
        {image ? (
          <>
            <Image src={image} alt="" fill sizes={lead ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"} className="object-cover transition-transform duration-200 group-hover:scale-[1.03]" />
            {post.category ? <span className="in-data-[view=list]:hidden absolute left-3 top-3 max-w-[calc(100%-1.5rem)] truncate rounded-full border border-white/20 bg-black/40 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">{post.category}</span> : null}
          </>
        ) : (
          <FallbackCover kind="write" small={!lead} title={post.title} label={post.category ?? undefined} meta={date} className="absolute inset-0 aspect-auto transition-transform duration-200 group-hover:scale-[1.03]" />
        )}
      </Link>

      {/* Every card follows the prototype: tags, title, excerpt (not on side cards), then the meta row. */}
      <div className={cn("flex min-w-0 flex-1 flex-col gap-2.5", lead ? "p-5 sm:p-6" : side ? "flex-none p-4" : "p-4 sm:px-[1.125rem] in-data-[view=list]:p-0")}>
        <div className="relative z-10"><TagChips tags={post.tags} label={t("blog.articleTags")} /></div>
        <h3 className={cn("line-clamp-2 font-semibold leading-snug tracking-tight wrap-anywhere", lead ? "text-2xl" : side ? "text-base" : "text-lg")}>
          <Link href={href} className="rounded-sm transition-colors after:absolute after:inset-0 after:content-[''] hover:text-write focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
            {post.title}
          </Link>
        </h3>
        {!side && post.excerpt.trim() ? <p className={cn("line-clamp-2 leading-6 text-foreground-secondary wrap-anywhere", lead ? "text-[0.9375rem]" : "text-sm max-sm:in-data-[view=list]:hidden")}>{post.excerpt.trim()}</p> : null}
        <div className="mt-auto flex min-w-0 flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs text-foreground-secondary">
          {meta}
          {lead ? (
            <span aria-hidden="true" className="ml-auto inline-flex items-center gap-1 text-sm font-medium text-write">
              {t("blog.readArticle")}
              <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}
