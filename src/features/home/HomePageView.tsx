import * as React from "react";
import { Suspense } from "react";
import { HomeContentSkeleton } from "@/components/common/PageSkeletons";
import { HeroSection } from "./components/HeroSection";
import { HeroProfileCard } from "./components/HeroProfileCard";
import { TechTicker } from "./components/TechTicker";
import { WritingSection } from "./components/WritingSection";
import { FeaturedProjectsSection } from "./components/FeaturedProjectsSection";
import { HomeGamesSection } from "./components/HomeGamesSection";
import { HomeCtaSection } from "./components/HomeCtaSection";
import { HomeSearchPanel } from "./components/HomeSearchPanel";
import { createSearchDocuments } from "@/features/search/create-search-documents";
import { GAMES } from "@/features/games/games.config";
import type { Post } from "@/types/post";
import { compareProjects } from "@/features/projects/project-sort";
import { getHomeData } from "./home-data";
import { HeroSpaceBackdrop } from "./components/HeroSpaceBackdrop";
import { getTranslator } from "@/i18n/server";

function postTimestamp(post: Post) {
  const value = Date.parse(post.publishedAt ?? post.createdAt);
  return Number.isNaN(value) ? 0 : value;
}

async function HomeDataSections() {
  const [{ posts, projects }, { t }] = await Promise.all([getHomeData(), getTranslator()]);

  const publishedPosts = posts
    .filter(
      (post) =>
        post.published &&
        post.title.trim().length > 0 &&
        post.slug.trim().length > 0,
    )
    .sort((a, b) => postTimestamp(b) - postTimestamp(a));
  const latestPosts = publishedPosts.slice(0, 4);

  const publishedProjects = projects
    .filter(
      (project) =>
        project.published &&
        project.title.trim().length > 0 &&
        project.slug.trim().length > 0,
    )
    .sort(compareProjects);
  const featuredProjects = publishedProjects
    .filter((project) => project.featured)
    .slice(0, 3);

  const searchDocuments = [
    ...createSearchDocuments({ posts: publishedPosts, projects: publishedProjects }),
    ...GAMES.map((game) => ({ id: `game-${game.slug}`, type: "game" as const, title: t(game.titleKey), description: t(game.descriptionKey), href: game.href, tags: [] })),
  ];

  return <>
    <HomeSearchPanel documents={searchDocuments} />
    <FeaturedProjectsSection projects={featuredProjects.length > 0 ? featuredProjects : publishedProjects.slice(0, 3)} />
    <WritingSection posts={latestPosts} />
  </>;
}

export async function HomePageView() {
  const { t } = await getTranslator();
  return <>
    <section
      data-home-hero
      className="relative overflow-hidden border-b border-border bg-surface/30"
    >
      <HeroSpaceBackdrop />
      <div aria-hidden="true" className="brand-gradient-soft pointer-events-none absolute -right-32 -top-40 hidden size-96 rounded-full blur-3xl sm:block" />
      <div className="hero-space-content relative mx-auto grid max-w-page gap-10 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-12 lg:items-center lg:gap-14 lg:px-8 lg:py-20">
        <HeroSection />
        <HeroProfileCard codeLabel={t("home.codeProfileLabel")} />
      </div>
    </section>
    <TechTicker label={t("home.techStackLabel")} />
    <div className="mx-auto max-w-page space-y-14 px-4 py-12 sm:px-6 lg:space-y-20 lg:px-8 lg:py-16">
      <Suspense fallback={<HomeContentSkeleton label={t("common.loadingContent")} />}><HomeDataSections /></Suspense>
      <HomeGamesSection />
      <HomeCtaSection />
    </div>
  </>;
}
