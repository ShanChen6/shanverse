/*
 * Tech names come from hand-typed data (home ticker, Notion "Tech Stack"), so the same
 * technology shows up as "NextJS", "Next.js" or "next". normalizeTech folds those into one
 * display name; techLogo returns the full-colour SVG in public/tech for it, if there is one.
 * Logos are picked for the dark theme (black-by-brand marks are drawn in light ink).
 */

type TechEntry = { name: string; logo?: string; aliases?: string[] };

const TECH: TechEntry[] = [
	{ name: "HTML", logo: "html", aliases: ["html5"] },
	{ name: "CSS", logo: "css", aliases: ["css3"] },
	{ name: "JavaScript", logo: "javascript", aliases: ["js", "ecmascript"] },
	{ name: "TypeScript", logo: "typescript", aliases: ["ts"] },
	{ name: "React", logo: "react", aliases: ["reactjs"] },
	{ name: "React Native", logo: "react-native" },
	{ name: "Next.js", logo: "nextjs", aliases: ["next"] },
	{ name: "Tailwind CSS", logo: "tailwindcss", aliases: ["tailwind"] },
	{ name: "Node.js", logo: "nodejs", aliases: ["node"] },
	{ name: "NestJS", logo: "nestjs", aliases: ["nest"] },
	{ name: "Express", logo: "express", aliases: ["expressjs"] },
	{ name: "Playwright", logo: "playwright" },
	{ name: "Storybook", logo: "storybook" },
	{ name: "TanStack Query", logo: "tanstack", aliases: ["tanstack", "reactquery"] },
	{ name: "shadcn/ui", logo: "shadcn-ui", aliases: ["shadcn"] },
	{ name: "Prisma", logo: "prisma" },
	{ name: "Postman", logo: "postman" },
	{ name: "JWT", logo: "jwt", aliases: ["jsonwebtoken", "jsonwebtokens"] },
	{ name: "Turborepo", logo: "turborepo", aliases: ["turbo"] },
	{ name: "Vite", logo: "vite" },
	{ name: "webpack", logo: "webpack" },
	{ name: "VS Code", logo: "vscode", aliases: ["visualstudiocode"] },
	{ name: "MongoDB", logo: "mongodb", aliases: ["mongo"] },
	{ name: "MySQL", logo: "mysql" },
	{ name: "NGINX", logo: "nginx" },
	{ name: "PostgreSQL", logo: "postgresql", aliases: ["postgres", "psql"] },
	{ name: "Redis", logo: "redis" },
	{ name: "Docker", logo: "docker" },
	{ name: "GitHub", logo: "github" },
	{ name: "Expo", logo: "expo" },
	{ name: "Git", logo: "git" },
	{ name: "Notion API", logo: "notion", aliases: ["notion"] },
	{ name: "Vercel", logo: "vercel" },
];

const key = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, "");

const lookup = new Map<string, TechEntry>();
for (const entry of TECH) {
	for (const alias of [entry.name, ...(entry.aliases ?? [])]) lookup.set(key(alias), entry);
}

/** The display name for a technology; unknown names are returned trimmed, unchanged. */
export function normalizeTech(value: string): string {
	return lookup.get(key(value))?.name ?? value.trim();
}

/** Public path of the technology's logo, or null when there is none. */
export function techLogo(value: string): string | null {
	const logo = lookup.get(key(value))?.logo;
	return logo ? `/tech/${logo}.svg` : null;
}
