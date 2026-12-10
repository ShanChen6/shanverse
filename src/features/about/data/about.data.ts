// Visible text lives in i18n/messages/*/about.ts; these lists only fix the
// order, the years and the message keys.
export type PrincipleKey = "understand" | "systematic" | "experience" | "improve";
export type ExperienceKey = "cLabs" | "sapo" | "side";
export type ExperienceKind = "fullTime" | "internship" | "freelance" | "sideProject";

export type ExperienceEntry = {
  key: ExperienceKey;
  /** Year range; null "to" means "now". */
  from: number;
  to: number | null;
  kind: ExperienceKind;
  /** Up to three project titles, as written in Notion; each links to its case study when found. */
  keyProjects: string[];
  /** Count every other personal project as "+N more". */
  countOtherProjects?: true;
};

/** Newest first, one entry per workplace. */
export const experience: ExperienceEntry[] = [
  { key: "cLabs", from: 2025, to: 2026, kind: "fullTime", keyProjects: ["Mirroto", "Signal Trading Platform"] },
  { key: "sapo", from: 2023, to: 2024, kind: "internship", keyProjects: [] },
  { key: "side", from: 2023, to: null, kind: "sideProject", keyProjects: ["Shanverse", "Shanflow", "Shanity"], countOtherProjects: true },
];

/** How many entries show before "Show all experience". */
export const EXPERIENCE_VISIBLE = 4;

export const education: { key: "mis" | "ba"; from: number; to: number }[] = [
  { key: "mis", from: 2020, to: 2022 },
  { key: "ba", from: 2016, to: 2020 },
];

/** Hand-written; the rest of the Toolkit comes from the projects' Tech Stack in Notion. */
export const focusAreas = ["UI/UX", "Accessibility", "Performance", "Design Systems", "Web Security"];

export const productPrinciples: PrincipleKey[] = ["understand", "systematic", "experience", "improve"];

/** Public path of the CV, or null to hide the Download CV button until there is one. */
export const CV_PATH: string | null = null;
