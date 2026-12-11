import * as React from "react";

import { TianwuLoader } from "@/components/mascot/TianwuScenes";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/cn";

/*
 * Loading shapes that mirror the redesigned pages (2026-12): same widths, columns and
 * section order, so content drops into place instead of jumping. Keep them in step
 * when a page layout changes.
 */

function Status({ label, className, children }: { label: string; className?: string; children: React.ReactNode }) {
  return (
    <div role="status" aria-busy="true" className={className}>
      <span className="sr-only">{label}</span>
      <TianwuLoader className="mx-auto max-w-xl" />
      <div aria-hidden="true">{children}</div>
    </div>
  );
}

/** Breadcrumb, eyebrow, H1 and intro, as PageHeader draws them. */
function PageHeadSkeleton({ crumbs = true, pill = false }: { crumbs?: boolean; pill?: boolean }) {
  return (
    <div className="space-y-4">
      {crumbs ? <Skeleton className="h-4 w-36" /> : null}
      {pill ? <Skeleton className="h-6 w-28 rounded-full" /> : <Skeleton className="h-3 w-20" />}
      <Skeleton className="h-10 w-full max-w-md" />
      <Skeleton className="h-5 w-full max-w-2xl" />
    </div>
  );
}

/** Eyebrow, H2 and one-line subtitle, as SectionHeader draws them. */
function SectionHeadSkeleton({ viewAll = false }: { viewAll?: boolean }) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div className="space-y-2.5">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-7 w-48" />
        <Skeleton className="h-4 w-72 max-w-full" />
      </div>
      {viewAll ? <Skeleton className="hidden h-4 w-20 sm:block" /> : null}
    </div>
  );
}

function ChipsSkeleton({ widths }: { widths: string[] }) {
  return (
    <div className="flex gap-2 overflow-hidden">
      {widths.map((width, index) => <Skeleton key={index} className={cn("h-9 shrink-0 rounded-full", width)} />)}
    </div>
  );
}

function SearchPanelSkeleton({ chips }: { chips: string[] }) {
  return (
    <div className="space-y-4 rounded-panel border border-border bg-surface p-5 sm:p-6">
      <div className="space-y-2"><Skeleton className="h-3 w-28" /><Skeleton className="h-5 w-56" /></div>
      <div className="flex gap-2"><Skeleton className="h-11 flex-1" /><Skeleton className="h-11 w-24" /></div>
      <ChipsSkeleton widths={chips} />
    </div>
  );
}

/** Card with media on top: post, project and game cards. */
function CardSkeleton({ media = "aspect-video", lines = 2, className }: { media?: string; lines?: number; className?: string }) {
  return (
    <div className={cn("flex flex-col overflow-hidden rounded-card border border-border bg-surface", className)}>
      <Skeleton className={cn("w-full rounded-none", media)} />
      <div className="space-y-3 p-4 sm:p-5">
        <Skeleton className="h-5 w-4/5" />
        {Array.from({ length: lines }, (_, index) => <Skeleton key={index} className={cn("h-4", index === lines - 1 ? "w-2/3" : "w-full")} />)}
        <Skeleton className="h-4 w-24" />
      </div>
    </div>
  );
}

/** One large lead card and two stacked side cards (blog Featured, games "The big ones"). */
function LeadAndSideSkeleton() {
  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
      <CardSkeleton media="aspect-[2/1]" lines={2} />
      <div className="grid gap-4">
        <CardSkeleton media="aspect-[16/9] lg:aspect-auto lg:min-h-36 lg:flex-1" lines={1} />
        <CardSkeleton media="aspect-[16/9] lg:aspect-auto lg:min-h-36 lg:flex-1" lines={1} />
      </div>
    </div>
  );
}

function CardGridSkeleton({ count = 3, media }: { count?: number; media?: string }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }, (_, index) => <CardSkeleton key={index} media={media} />)}
    </div>
  );
}

/** Image beside text, alternating sides, as the featured project rows (Home starts text-first, /projects image-first). */
function CaseStudyRowsSkeleton({ count, imageFirst = false }: { count: number; imageFirst?: boolean }) {
  return (
    <div className="divide-y divide-border border-t border-border">
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="grid items-center gap-6 py-6 md:grid-cols-2 md:gap-10 sm:py-8">
          <Skeleton className={cn("aspect-video w-full rounded-card", index % 2 === (imageFirst ? 1 : 0) ? "md:order-last" : undefined)} />
          <div className="space-y-3">
            <Skeleton className="h-6 w-24 rounded-full" />
            <Skeleton className="h-7 w-48" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
            <div className="flex gap-2 pt-1"><Skeleton className="h-6 w-16 rounded-full" /><Skeleton className="h-6 w-14 rounded-full" /><Skeleton className="h-6 w-20 rounded-full" /></div>
            <Skeleton className="h-4 w-32" />
          </div>
        </div>
      ))}
    </div>
  );
}

const CATEGORY_CHIPS = ["w-24", "w-36", "w-32", "w-36", "w-24"];

/** /games: header, group chips, The big ones, More games. */
export function ListPageSkeleton({ label }: { label: string }) {
  return (
    <Status label={label} className="mx-auto w-full max-w-page space-y-8 px-page py-6 sm:py-8">
      <div className="space-y-10">
        <PageHeadSkeleton />
        <ChipsSkeleton widths={CATEGORY_CHIPS} />
        <section className="space-y-6"><SectionHeadSkeleton /><LeadAndSideSkeleton /></section>
        <section className="space-y-6"><SectionHeadSkeleton /><CardGridSkeleton count={6} /></section>
      </div>
    </Status>
  );
}

/** A game page: header with category pill, the stage, and the sticky How to play column. */
export function GamePageSkeleton({ label }: { label: string }) {
  return (
    <Status label={label} className="mx-auto w-full max-w-page space-y-8 px-page py-6 sm:py-8">
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-10">
        <div className="min-w-0 space-y-6">
          <PageHeadSkeleton pill />
          <Skeleton className="h-4 w-44" />
          <Skeleton className="aspect-[4/3] w-full rounded-panel sm:aspect-[16/10]" />
        </div>
        <div className="hidden space-y-4 lg:block">
          <div className="space-y-4 rounded-card border border-border bg-surface p-5">
            <Skeleton className="h-5 w-28" />
            {Array.from({ length: 4 }, (_, index) => <div key={index} className="flex gap-3"><Skeleton className="size-6 shrink-0 rounded-full" /><div className="flex-1 space-y-2"><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-3/4" /></div></div>)}
          </div>
          <Skeleton className="h-16 w-full rounded-card" />
        </div>
      </div>
    </Status>
  );
}

/** Post and project pages: split hero, then rail, body and table of contents. */
export function DetailPageSkeleton({ label }: { label: string }) {
  return (
    <Status label={label} className="mx-auto w-full max-w-page space-y-8 px-page py-6 sm:py-8">
      <div className="space-y-10">
        <div className="grid items-center gap-8 min-[90rem]:grid-cols-2 min-[90rem]:gap-12">
          <header className="min-w-0 space-y-5"><Skeleton className="h-4 w-48 max-w-full" /><Skeleton className="h-7 w-28 rounded-full" /><Skeleton className="h-12 w-4/5" /><Skeleton className="h-5 w-full max-w-3xl" /><div className="flex gap-4"><Skeleton className="h-5 w-28" /><Skeleton className="h-5 w-24" /><Skeleton className="h-5 w-20" /></div></header>
          <Skeleton className="aspect-[2/1] w-full rounded-panel lg:aspect-[3.2/1] min-[90rem]:aspect-[16/10]" />
        </div>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,720px)_280px] lg:justify-between min-[90rem]:grid-cols-[200px_minmax(0,720px)_280px]">
          <div className="hidden space-y-4 min-[90rem]:block"><Skeleton className="h-5 w-28" /><Skeleton className="h-5 w-24" /><div className="flex gap-2 pt-4"><Skeleton className="size-9 rounded-full" /><Skeleton className="size-9 rounded-full" /><Skeleton className="size-9 rounded-full" /></div></div>
          <div className="min-w-0 space-y-5"><Skeleton className="h-20 w-full rounded-card" /><Skeleton className="h-7 w-2/3" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-5/6" /><Skeleton className="h-7 w-1/2" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-4/5" /><Skeleton className="h-40 w-full rounded-card" /></div>
          <div className="hidden lg:block"><div className="space-y-3 rounded-card border border-border bg-surface p-5"><Skeleton className="h-5 w-28" /><Skeleton className="h-4 w-full" /><Skeleton className="h-4 w-4/5" /><Skeleton className="h-4 w-3/5" /><Skeleton className="h-4 w-2/3" /></div></div>
        </div>
      </div>
    </Status>
  );
}

/** Home below the ticker: search panel, What I'm building rows, Notes from the work list. */
export function HomeContentSkeleton({ label }: { label: string }) {
  return (
    <Status label={label} className="space-y-14 lg:space-y-20">
      <div className="space-y-14 lg:space-y-20">
        <SearchPanelSkeleton chips={["w-12", "w-16", "w-20", "w-20"]} />
        <section className="space-y-6"><SectionHeadSkeleton viewAll /><CaseStudyRowsSkeleton count={3} /></section>
        <section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div className="space-y-3"><Skeleton className="h-3 w-20" /><Skeleton className="h-7 w-52" /><Skeleton className="h-4 w-64 max-w-full" /><Skeleton className="h-4 w-20" /></div>
          <div className="divide-y divide-border border-t border-border">
            {Array.from({ length: 4 }, (_, index) => <div key={index} className="flex gap-6 py-4"><Skeleton className="h-4 w-20 shrink-0" /><div className="flex-1 space-y-2"><Skeleton className="h-3 w-28" /><Skeleton className="h-5 w-4/5" /></div></div>)}
          </div>
        </section>
      </div>
    </Status>
  );
}

/** /blog below the header: search panel, Featured, Latest articles. */
export function BlogDataSkeleton({ label }: { label: string }) {
  return (
    <Status label={label} className="space-y-8">
      <div className="space-y-10">
        <SearchPanelSkeleton chips={["w-24", "w-40", "w-32", "w-40", "w-24"]} />
        <section className="space-y-6"><SectionHeadSkeleton /><LeadAndSideSkeleton /></section>
        <section className="space-y-6"><SectionHeadSkeleton /><CardGridSkeleton count={6} /></section>
      </div>
    </Status>
  );
}

/** /projects below the header: status chips, Featured rows, More projects grid. */
export function ProjectsDataSkeleton({ label }: { label: string }) {
  return (
    <Status label={label} className="space-y-8">
      <div className="space-y-10">
        <ChipsSkeleton widths={["w-12", "w-28", "w-28"]} />
        <section className="space-y-6"><SectionHeadSkeleton /><CaseStudyRowsSkeleton count={3} imageFirst /></section>
        <section className="space-y-6"><SectionHeadSkeleton /><CardGridSkeleton count={3} /></section>
      </div>
    </Status>
  );
}
