import { normalizeTech } from "@/lib/tech-logos";

export type ToolkitGroupKey = "frontend" | "backend" | "tools" | "other";

// Which Toolkit column a technology goes in, by its normalised name.
// A technology not listed here lands in "Other" until it is added.
const GROUP_OF: Record<string, ToolkitGroupKey> = {
  HTML: "frontend", CSS: "frontend", JavaScript: "frontend", TypeScript: "frontend", React: "frontend",
  "React Native": "frontend", "Next.js": "frontend", "Tailwind CSS": "frontend", "shadcn/ui": "frontend",
  TanStack: "frontend", "TanStack Query": "frontend", Zustand: "frontend", Redux: "frontend", Vite: "frontend",
  Storybook: "frontend", Expo: "frontend", "Three.js": "frontend", Webpack: "frontend",
  "Node.js": "backend", NestJS: "backend", Express: "backend", Prisma: "backend", PostgreSQL: "backend",
  MySQL: "backend", MongoDB: "backend", Redis: "backend", JWT: "backend", "Socket.IO": "backend",
  Notion: "backend", "Notion API": "backend", GraphQL: "backend", "REST API": "backend",
  Git: "tools", GitHub: "tools", "VS Code": "tools", Vercel: "tools", Docker: "tools", Nginx: "tools",
  Postman: "tools", Playwright: "tools", Turborepo: "tools", Jest: "tools", Vitest: "tools",
};

export const TOOLKIT_GROUPS: ToolkitGroupKey[] = ["frontend", "backend", "tools", "other"];

export type Toolkit = { key: ToolkitGroupKey; items: string[] }[];

/**
 * The About Toolkit, built from every project's Tech Stack in Notion: names are
 * normalised and merged, ordered by how many projects use them (ties by name),
 * then split into groups. Empty groups are left out.
 */
export function buildToolkit(stacks: string[][]): Toolkit {
  const counts = new Map<string, number>();
  for (const stack of stacks) {
    for (const name of new Set(stack.map(normalizeTech).filter(Boolean))) counts.set(name, (counts.get(name) ?? 0) + 1);
  }
  const ordered = [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([name]) => name);
  return TOOLKIT_GROUPS.map((key) => ({ key, items: ordered.filter((name) => (GROUP_OF[name] ?? "other") === key) })).filter((group) => group.items.length);
}
