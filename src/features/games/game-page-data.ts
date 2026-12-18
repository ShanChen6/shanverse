import "server-only";

import { unstable_cache } from "next/cache";
import { cache } from "react";

import { NOTION_REVALIDATE_SECONDS } from "@/features/notion/cache";
import { notionService } from "@/services/notion.service";
import type { NotionGamePage } from "@/types/notion";

const loadGamePage = unstable_cache((slug: string) => notionService.getGameBySlug(slug), ["notion-game-page"], {
  revalidate: NOTION_REVALIDATE_SECONDS,
  tags: ["notion-games"],
});

/**
 * The Notion landing page for a game that runs on its own website. Returns null
 * when the Games database isn't set up, has no published row for this slug, or
 * Notion is unavailable, so the page can fall back to its built-in copy.
 */
export const getGamePage = cache(async (slug: string): Promise<NotionGamePage | null> => {
  try {
    return await loadGamePage(slug);
  } catch (error) {
    console.warn(`[games] Notion is unavailable for ${slug}, using the built-in copy:`, error instanceof Error ? error.message : error);
    return null;
  }
});
