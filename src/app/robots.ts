import type { MetadataRoute } from "next";
import { buildAbsoluteUrl } from "@/config/seo.config";

// Crawlers that collect pages to train AI models. They are also denied in vercel.json,
// because not all of them honour robots.txt. Assistants that fetch a page for a user
// (ChatGPT-User, OAI-SearchBot, Claude-User, PerplexityBot) stay allowed.
const AI_TRAINING_CRAWLERS = [
  "GPTBot",
  "ClaudeBot",
  "anthropic-ai",
  "CCBot",
  "Bytespider",
  "meta-externalagent",
  "meta-webindexer",
  "Amazonbot",
  "Applebot-Extended",
  "Google-Extended",
  "Diffbot",
  "cohere-ai",
  "ImagesiftBot",
  "Omgilibot",
  "Timpibot",
  "PanguBot",
];

export default function robots(): MetadataRoute.Robots {
  const production = process.env.VERCEL_ENV ? process.env.VERCEL_ENV === "production" : process.env.NODE_ENV === "production";
  return {
    rules: production
      ? [
          { userAgent: AI_TRAINING_CRAWLERS, disallow: "/" },
          { userAgent: "*", allow: ["/", "/api/og", "/api/notion-media/"], disallow: ["/api/"] },
        ]
      : { userAgent: "*", disallow: "/" },
    sitemap: buildAbsoluteUrl("/sitemap.xml"),
    host: buildAbsoluteUrl("/"),
  };
}
