import { richTextValue } from "@/components/common/notion/table-of-contents";
import type { NotionContentBlock, NotionRichText } from "@/types/notion";

export type CaseStudyKind =
  | "overview"
  | "features"
  | "architecture"
  | "problem"
  | "solution"
  | "result"
  | "lessons"
  | "setup";

// Heading texts, lower case and without accents, that mark a case-study section in a Notion page.
const KIND_NAMES: Record<CaseStudyKind, string[]> = {
  overview: ["tong quan", "overview", "gioi thieu", "introduction", "about"],
  features: [
    "tinh nang kho da lam", "tinh nang", "diem noi bat", "highlights", "tinh nang chinh", "san pham va chuc nang", "chuc nang", "chuc nang chinh",
    "features", "key features", "hard features", "what i built",
  ],
  architecture: ["kien truc va cong nghe", "kien truc", "cong nghe", "architecture", "tech stack", "stack", "architecture and tech"],
  problem: ["van de", "problem", "the problem", "challenge", "challenges", "thach thuc", "bai toan"],
  solution: ["giai phap", "solution", "the solution", "approach", "cach lam", "cach giai quyet"],
  result: ["ket qua va bai hoc", "ket qua", "result", "results", "outcome", "outcomes", "impact", "tac dong", "results and lessons"],
  lessons: ["bai hoc", "lessons", "lessons learned", "takeaways", "dieu hoc duoc"],
  setup: [
    "chay du an o may local", "cau hinh chay local", "chay local", "chay du an", "cai dat", "cai dat va chay",
    "huong dan cai dat", "getting started", "local setup", "run locally", "running locally", "setup", "installation",
  ],
};

export function normalizeHeading(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/gu, "")
    .replace(/đ/giu, "d")
    .toLowerCase()
    .replace(/[:：.\s]+$/u, "")
    .replace(/\s+/gu, " ")
    .trim();
}

export function caseStudyKind(heading: string): CaseStudyKind | null {
  const name = normalizeHeading(heading);
  for (const [kind, names] of Object.entries(KIND_NAMES) as [CaseStudyKind, string[]][]) {
    if (names.includes(name)) return kind;
  }
  return null;
}

export type CaseStudySection = {
  /** Set when the heading is one of the known names; other sections are shown plainly. */
  kind: CaseStudyKind | null;
  heading: NotionContentBlock;
  blocks: NotionContentBlock[];
};

export type CaseStudy = {
  /** Everything before the first heading. */
  intro: NotionContentBlock[];
  /** Sections in page order, without the local-setup one and without empty ones. */
  sections: CaseStudySection[];
  /** "Run it locally" section, shown last in a closed toggle and left out of the ToC. */
  setup: CaseStudySection | null;
};

/**
 * Splits a project page at its top-level "Heading 2" blocks into the fixed
 * case-study frame. Sections without content are dropped, so an empty
 * "Kết quả và bài học" heading in Notion is hidden on the site.
 */
export function splitCaseStudy(blocks: NotionContentBlock[]): CaseStudy {
  const intro: NotionContentBlock[] = [];
  const all: CaseStudySection[] = [];
  for (const block of blocks) {
    if (block.type === "heading_2") {
      all.push({ kind: caseStudyKind(richTextValue(block)), heading: block, blocks: [] });
    } else if (all.length) {
      all[all.length - 1].blocks.push(block);
    } else {
      intro.push(block);
    }
  }
  const filled = all.filter((section) => section.blocks.length > 0);
  const setup = filled.find((section) => section.kind === "setup") ?? null;
  return { intro, sections: filled.filter((section) => section !== setup), setup };
}

/** The blocks the ToC is built from: everything shown as a heading on the page. */
export function caseStudyTocBlocks(study: CaseStudy): NotionContentBlock[] {
  return [...study.intro, ...study.sections.flatMap((section) => [section.heading, ...section.blocks])];
}

export type ProjectFeature = { id: string; title: string | null; description: NotionRichText[]; children: NotionContentBlock[] };

/**
 * Reads a features list item written as "**Title:** description". The leading
 * bold text becomes the title; an item without bold text has no title.
 */
export function parseFeature(block: NotionContentBlock): ProjectFeature {
  const items = block.richText;
  let index = 0;
  while (index < items.length && items[index].annotations?.bold) index += 1;
  const title = items.slice(0, index).map((item) => item.plainText).join("").replace(/[\s:：–-]+$/u, "").trim();
  const rest = items.slice(index).map((item) => ({ ...item }));
  if (rest.length) rest[0] = { ...rest[0], plainText: rest[0].plainText.replace(/^[\s:：–-]+/u, "") };
  if (!title) return { id: block.id, title: null, description: block.richText, children: block.children };
  return { id: block.id, title, description: rest.filter((item) => item.plainText.length > 0), children: block.children };
}

/** Splits a features section into its first bulleted or numbered list (as cards) and the blocks around it. */
export function splitFeatureList(blocks: NotionContentBlock[]) {
  const isItem = (block: NotionContentBlock) => block.type === "bulleted_list_item" || block.type === "numbered_list_item";
  const start = blocks.findIndex(isItem);
  if (start < 0) return { before: blocks, features: [] as ProjectFeature[], after: [] as NotionContentBlock[] };
  let end = start;
  while (end < blocks.length && isItem(blocks[end])) end += 1;
  return { before: blocks.slice(0, start), features: blocks.slice(start, end).map(parseFeature), after: blocks.slice(end) };
}

export type FeatureGroup = { heading: NotionContentBlock; blocks: NotionContentBlock[] };

/**
 * Splits a features section that is written as H3 groups (e.g. "App" and "Admin",
 * each with its own list) into those groups. Returns null when there is no H3,
 * so the section is shown as a single grid of feature cards instead.
 */
export function splitFeatureGroups(blocks: NotionContentBlock[]): { before: NotionContentBlock[]; groups: FeatureGroup[] } | null {
  const first = blocks.findIndex((block) => block.type === "heading_3");
  if (first < 0) return null;
  const groups: FeatureGroup[] = [];
  for (const block of blocks.slice(first)) {
    if (block.type === "heading_3") groups.push({ heading: block, blocks: [] });
    else groups[groups.length - 1].blocks.push(block);
  }
  return { before: blocks.slice(0, first), groups };
}
