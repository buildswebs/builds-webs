import type { MetadataRoute } from "next";

const AI_AND_SEARCH_BOTS = [
  "Googlebot",
  "Google-Extended",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Perplexity-User",
  "ClaudeBot",
  "Claude-Web",
  "anthropic-ai",
  "Applebot-Extended",
  "Bingbot",
  "meta-externalagent",
  "FacebookBot",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      ...AI_AND_SEARCH_BOTS.map((userAgent) => ({
        userAgent,
        allow: ["/"],
        disallow: ["/api/", "/studio/"],
      })),
      {
        userAgent: "*",
        allow: ["/"],
        disallow: ["/api/", "/studio/"],
      },
    ],
    sitemap: "https://www.buildswebs.com/sitemap.xml",
    host: "https://www.buildswebs.com",
  };
}
