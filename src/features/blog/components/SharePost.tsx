"use client";

import * as React from "react";
import { Check, Link2, Share2 } from "lucide-react";

import { createSocialShareUrls, sharePost } from "@/features/blog/share-post";
import { useI18n } from "@/i18n/client";

type SharePostProps = {
  title: string;
  description: string;
  canonicalUrl: string;
  slug?: string;
};

type Feedback = "idle" | "shared" | "copied" | "error";

export function SharePost({ title, description, canonicalUrl }: SharePostProps) {
  const { t } = useI18n();
  const [feedback, setFeedback] = React.useState<Feedback>("idle");
  const resetTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const socialUrls = React.useMemo(
    () => createSocialShareUrls({ title, canonicalUrl }),
    [canonicalUrl, title],
  );

  const showFeedback = React.useCallback((next: Feedback) => {
    if (resetTimerRef.current !== null) clearTimeout(resetTimerRef.current);
    setFeedback(next);
    if (next !== "idle") {
      resetTimerRef.current = setTimeout(() => {
        resetTimerRef.current = null;
        setFeedback("idle");
      }, 2400);
    }
  }, []);

  React.useEffect(
    () => () => {
      if (resetTimerRef.current !== null) clearTimeout(resetTimerRef.current);
    },
    [],
  );

  const copyCanonicalUrl = React.useCallback(async () => {
    try {
      await navigator.clipboard.writeText(canonicalUrl);
      showFeedback("copied");
    } catch {
      showFeedback("error");
    }
  }, [canonicalUrl, showFeedback]);

  const handleShare = React.useCallback(async () => {
    showFeedback("idle");
    const result = await sharePost(
      { title, text: description, url: canonicalUrl },
      {
        share: navigator.share?.bind(navigator),
        writeText: navigator.clipboard?.writeText.bind(navigator.clipboard),
      },
    );
    if (result === "shared") showFeedback("shared");
    if (result === "copied") showFeedback("copied");
    if (result === "failed") showFeedback("error");
  }, [canonicalUrl, description, showFeedback, title]);

  const iconButton =
    "group grid size-11 place-items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";
  const markClass = "size-[34px] bg-foreground-secondary transition-colors group-hover:bg-[image:var(--gradient-eyebrow)]";
  const mask = (mark: string) => ({ mask: `url(/social/circle/${mark}.png) center / contain no-repeat`, WebkitMask: `url(/social/circle/${mark}.png) center / contain no-repeat` });

  return (
    <div className="flex flex-wrap items-center gap-1">
      <span className="mr-1 text-sm text-muted">{t("blog.share")}</span>
      <button type="button" onClick={copyCanonicalUrl} aria-label={t("blog.copyLink")} title={t("blog.copyLink")} className={iconButton}>
        <span className="grid size-[34px] place-items-center rounded-full bg-foreground-secondary text-surface transition-colors group-hover:bg-[image:var(--gradient-eyebrow)]">
          {feedback === "copied" ? <Check aria-hidden="true" className="size-4" /> : <Link2 aria-hidden="true" className="size-4" />}
        </span>
      </button>
      <a href={socialUrls.facebook} target="_blank" rel="noopener noreferrer" aria-label={t("blog.shareOnFacebook")} title="Facebook" className={iconButton}>
        <span aria-hidden="true" className={markClass} style={mask("facebook")} />
      </a>
      <a href={socialUrls.linkedIn} target="_blank" rel="noopener noreferrer" aria-label={t("blog.shareOnLinkedIn")} title="LinkedIn" className={iconButton}>
        <span aria-hidden="true" className={markClass} style={mask("linkedin")} />
      </a>
      <a href={socialUrls.x} target="_blank" rel="noopener noreferrer" aria-label={t("blog.shareOnX")} title="X" className={iconButton}>
        <span aria-hidden="true" className={markClass} style={mask("x")} />
      </a>
      <button type="button" onClick={handleShare} aria-label={t("blog.share")} title={t("blog.share")} className={`${iconButton} sm:hidden`}>
        <Share2 aria-hidden="true" className="size-5 text-foreground-secondary" />
      </button>
      <span role="status" aria-live="polite" className={`text-sm ${feedback === "error" ? "text-danger" : "text-success"}`}>
        {feedback === "shared"
          ? t("blog.shared")
          : feedback === "copied"
            ? t("blog.copied")
            : feedback === "error"
              ? t("blog.shareFailed")
              : ""}
      </span>
    </div>
  );
}
