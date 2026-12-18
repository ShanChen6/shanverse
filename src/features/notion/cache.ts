/**
 * How long Notion data (and the pages built from it) stays cached before a visit
 * triggers a background refresh. Kept long on purpose: every refresh re-renders the
 * page on a Vercel Function and writes it to the ISR cache, and crawlers revisit
 * pages all day. After editing Notion, call /api/revalidate to update at once.
 */
export const NOTION_REVALIDATE_SECONDS = 60 * 60 * 24;
