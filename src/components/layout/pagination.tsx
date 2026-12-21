import * as React from "react";
import { ArrowLeft, ArrowRight, Ellipsis } from "lucide-react";
import { LocalizedLink as Link } from "@/components/i18n/LocalizedLink";

import type { ClientTranslate } from "@/i18n/client-messages";
import { cn } from "@/lib/cn";

export interface PaginationLabels {
  navigation: string;
  previous: string;
  next: string;
  page: (page: number) => string;
}

export function paginationLabels(t: ClientTranslate): PaginationLabels {
  return {
    navigation: t("common.pagination"),
    previous: t("common.previous"),
    next: t("common.next"),
    page: (page) => t("common.pageNumber", { page }),
  };
}

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  hrefBuilder: (page: number) => string;
  /** Localized text; pass translations from the calling page. */
  labels: PaginationLabels;
  className?: string;
}

function buildPages(
  currentPage: number,
  totalPages: number,
): Array<number | "dots"> {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const pages: Array<number | "dots"> = [1];
  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);

  if (start > 2) pages.push("dots");
  for (let page = start; page <= end; page += 1) pages.push(page);
  if (end < totalPages - 1) pages.push("dots");

  pages.push(totalPages);
  return pages;
}

export function Pagination({
  currentPage,
  totalPages,
  hrefBuilder,
  labels,
  className,
}: PaginationProps) {
  if (totalPages <= 1) return null;
  const safeCurrentPage = Math.min(Math.max(currentPage, 1), totalPages);
  const pages = buildPages(safeCurrentPage, totalPages);
  const canGoPrev = safeCurrentPage > 1;
  const canGoNext = safeCurrentPage < totalPages;

  return (
    <nav
      aria-label={labels.navigation}
      className={cn("flex flex-wrap items-center justify-center gap-2", className)}
    >
      <Link
        href={hrefBuilder(Math.max(1, safeCurrentPage - 1))}
        aria-disabled={!canGoPrev}
        tabIndex={!canGoPrev ? -1 : undefined}
        className={cn(
          "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm transition-colors focus-visible:ring-2 focus-visible:ring-primary",
          canGoPrev
            ? "hover:bg-surface text-foreground"
            : "pointer-events-none text-muted opacity-60",
        )}
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        {labels.previous}
      </Link>

      <ul className="flex flex-wrap items-center justify-center gap-1">
        {pages.map((page, index) => {
          if (page === "dots") {
            return (
              <li key={`dots-${index}`} aria-hidden="true" className="inline-flex h-11 w-8 items-center justify-center text-muted sm:h-10">
                <Ellipsis className="size-4" />
              </li>
            );
          }

          const isActive = page === safeCurrentPage;

          return (
            <li key={page}>
              <Link
                href={hrefBuilder(page)}
                aria-label={labels.page(page)}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "inline-flex size-11 items-center justify-center rounded-full border text-sm tabular-nums transition-colors focus-visible:ring-2 focus-visible:ring-primary sm:size-10",
                  isActive
                    ? "border-transparent bg-gradient-active font-semibold text-white"
                    : "border-border text-foreground hover:bg-surface",
                )}
              >
                {page}
              </Link>
            </li>
          );
        })}
      </ul>

      <Link
        href={hrefBuilder(Math.min(totalPages, safeCurrentPage + 1))}
        aria-disabled={!canGoNext}
        tabIndex={!canGoNext ? -1 : undefined}
        className={cn(
          "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm transition-colors focus-visible:ring-2 focus-visible:ring-primary",
          canGoNext
            ? "hover:bg-surface text-foreground"
            : "pointer-events-none text-muted opacity-60",
        )}
      >
        {labels.next}
        <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    </nav>
  );
}
