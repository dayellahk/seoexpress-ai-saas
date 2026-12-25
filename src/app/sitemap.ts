import type { MetadataRoute } from "next";
import { LOCALE_CODES } from "@/lib/locales";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://seoexpress-ai-saas.example";
  const routes = [
    "",
    "/how-it-works",
    "/results",
    "/languages",
    "/customer-stories",
    "/pricing",
    "/learn",
    "/research",
    "/tools",
    "/tools/robots-checker",
    "/tools/schema-generator",
    "/tools/llms-txt-generator",
    "/tools/internal-link-tools",
    "/integrations",
    "/free-check",
    "/about",
    "/changelog",
  ];

  const entries: MetadataRoute.Sitemap = [];
  for (const locale of LOCALE_CODES) {
    for (const route of routes) {
      entries.push({
        url: `${baseUrl}/${locale}${route}`,
        lastModified: new Date("2026-12-24"),
        changeFrequency: route === "" ? "daily" : "weekly",
        priority: route === "" ? 1.0 : route === "/pricing" || route === "/tools" ? 0.9 : 0.8,
      });
    }
  }
  return entries;
}
