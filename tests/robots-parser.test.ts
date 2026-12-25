import { describe, expect, it } from "vitest";
import {
  CRAWLER_SPECS,
  evaluateAllCrawlers,
  evaluateCrawlerAccess,
  normalizeDomainUrl,
} from "../src/lib/robots-parser";

describe("robots-parser", () => {
  it("normalizes bare domains and rejects invalid hosts", () => {
    expect(normalizeDomainUrl("seoexpress.ai")).toEqual({
      origin: "https://seoexpress.ai",
      hostname: "seoexpress.ai",
    });
    expect(normalizeDomainUrl("https://www.bloomandco.hk/products")).toEqual({
      origin: "https://www.bloomandco.hk",
      hostname: "www.bloomandco.hk",
    });
    expect(() => normalizeDomainUrl("not-a-domain")).toThrow();
  });

  it("evaluates all 16 crawlers (7 answer, 2 search, 7 training)", () => {
    expect(CRAWLER_SPECS).toHaveLength(16);
    const openRobots = `
User-agent: *
Allow: /
Sitemap: https://example.com/sitemap.xml
`;
    const result = evaluateAllCrawlers(openRobots);
    expect(result.summary.answerAllowed).toBe(7);
    expect(result.summary.answerTotal).toBe(7);
    expect(result.summary.searchAllowed).toBe(2);
    expect(result.summary.trainingAllowed).toBe(7);
    expect(result.sitemaps).toEqual(["https://example.com/sitemap.xml"]);
  });

  it("respects agent-specific disallow precedence over wildcard allow", () => {
    const selectiveRobots = `
User-agent: *
Allow: /

User-agent: GPTBot
Disallow: /

User-agent: PerplexityBot
Disallow: /
`;
    expect(evaluateCrawlerAccess(selectiveRobots, "Googlebot").allowed).toBe(true);
    expect(evaluateCrawlerAccess(selectiveRobots, "OAI-SearchBot").allowed).toBe(true);
    expect(evaluateCrawlerAccess(selectiveRobots, "GPTBot").allowed).toBe(false);
    expect(evaluateCrawlerAccess(selectiveRobots, "PerplexityBot").allowed).toBe(false);

    const summary = evaluateAllCrawlers(selectiveRobots).summary;
    expect(summary.answerAllowed).toBe(6);
    expect(summary.trainingAllowed).toBe(6);
  });
});
