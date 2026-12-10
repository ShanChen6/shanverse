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

  return (
    <article
      aria-label={post.title}
      className={cn(
        "group relative flex h-full min-w-0 flex-col overflow-hidden rounded-card border border-border bg-surface transition-colors hover:border-write/40",
        side && "sm:flex-row",
      )}
    >
      <Link
        href={href}
        tabIndex={-1}
        aria-hidden="true"
        data-card-media
        className={cn("relative block shrink-0 overflow-hidden border-b border-border", side ? "aspect-[16/10] sm:aspect-auto sm:w-2/5 sm:border-b-0 sm:border-r" : "aspect-[16/10]")}
      >
        {image ? (
          <>
            <Image src={image} alt="" fill sizes={lead ? "(min-width: 1024px) 60vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"} className="object-cover transition-transform duration-200 group-hover:scale-[1.03]" />
            {post.category ? <span className="absolute left-3 top-3 max-w-[calc(100%-1.5rem)] truncate rounded-full border border-white/20 bg-black/40 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">{post.category}</span> : null}
          </>
        ) : (
          <FallbackCover kind="write" compact={side} title={post.title} label={post.category ?? undefined} meta={date} className={cn("h-full transition-transform duration-200 group-hover:scale-[1.03]", side && "sm:aspect-auto")} />
        )}
      </Link>

      <div className={cn("flex min-w-0 flex-1 flex-col gap-3 p-5", lead && "sm:p-6")}>
        <div className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-1 text-xs text-foreground-secondary">
          <span className="inline-flex min-w-0 items-center gap-1.5">
            <Image src="/logo/logo_shanverse.png" alt="" width={20} height={20} className="size-5 shrink-0 rounded-full object-contain" />
            <span className="truncate font-medium text-foreground">{post.authorName?.trim() || "Shanverse"}</span>
          </span>
          {date ? <span className="inline-flex items-center gap-1.5"><CalendarDays aria-hidden="true" className="size-3.5" /><time dateTime={dateValue ?? undefined}>{date}</time></span> : null}
          {minutes ? <span className="inline-flex items-center gap-1.5"><Clock aria-hidden="true" className="size-3.5" />{t("blog.readingTime", { minutes })}</span> : null}
        </div>

        <h3 className={cn("line-clamp-2 font-semibold leading-snug tracking-tight wrap-anywhere", lead ? "text-2xl" : "text-lg")}>
          <Link href={href} className="rounded-sm transition-colors after:absolute after:inset-0 after:content-[''] hover:text-write focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
            {post.title}
          </Link>
        </h3>
        {post.excerpt.trim() && !side ? <p className={cn("text-sm leading-6 text-foreground-secondary wrap-anywhere", lead ? "line-clamp-3" : "line-clamp-2")}>{post.excerpt.trim()}</p> : null}

        <div className="relative z-10 mt-auto flex flex-wrap items-center justify-between gap-3 pt-1">
          <TagChips tags={post.tags} label={t("blog.articleTags")} />
          <span aria-hidden="true" className="inline-flex items-center gap-1 text-sm font-medium text-write">
            {t("common.readMore")}
            <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </article>
  );
}
