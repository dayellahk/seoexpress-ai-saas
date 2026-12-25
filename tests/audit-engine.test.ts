import { describe, expect, it } from "vitest";
import {
  BLOOM_SAMPLE_REPORT,
  buildAuditReportFromSignals,
  extractHtmlSignals,
} from "../src/lib/audit-engine";

describe("audit-engine", () => {
  it("extracts SEO and GEO signals from HTML markup", () => {
    const html = `
      <!doctype html>
      <html>
        <head>
          <title>Bloom & Co. — Same-Day Flowers in Hong Kong</title>
          <meta name="description" content="Order fresh locally sourced bouquets with same-day delivery across Hong Kong before 3 PM." />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <link rel="canonical" href="https://bloomandco.hk/" />
          <meta property="og:title" content="Bloom & Co." />
          <link rel="alternate" hreflang="zh-Hant-HK" href="https://bloomandco.hk/zh-hk" />
          <link rel="alternate" hreflang="en" href="https://bloomandco.hk/en" />
          <script type="application/ld+json">{"@type":"FAQPage"}</script>
          <script type="application/ld+json">{"@type":"Florist"}</script>
        </head>
        <body>
          <h1>Same-Day Flower Delivery in Hong Kong</h1>
          <img src="/a.jpg" alt="Fresh roses" />
          <img src="/b.jpg" alt="Peonies" />
          <p>Frequently asked questions about flower freshness and delivery.</p>
        </body>
      </html>
    `;

    const signals = extractHtmlSignals(html);
    expect(signals.title).toContain("Bloom & Co.");
    expect(signals.h1Count).toBe(1);
    expect(signals.hasCanonical).toBe(true);
    expect(signals.hasViewport).toBe(true);
    expect(signals.hasOpenGraph).toBe(true);
    expect(signals.jsonLdCount).toBe(2);
    expect(signals.hreflangCount).toBe(2);
    expect(signals.imgTotal).toBe(2);
    expect(signals.imgWithAlt).toBe(2);
    expect(signals.hasFaqSignals).toBe(true);
  });

  it("builds a complete 16-check, 14-chapter audit report", () => {
    expect(BLOOM_SAMPLE_REPORT.checks).toHaveLength(16);
    expect(BLOOM_SAMPLE_REPORT.chapters).toHaveLength(14);
    expect(BLOOM_SAMPLE_REPORT.aiVisibility).toHaveLength(6);
    expect(BLOOM_SAMPLE_REPORT.seoScore).toBeGreaterThanOrEqual(80);
    expect(BLOOM_SAMPLE_REPORT.geoScore).toBeGreaterThanOrEqual(80);

    const failingReport = buildAuditReportFromSignals({
      domain: "blocked-shop.example",
      liveFetched: true,
      isHttps: false,
      htmlSignals: extractHtmlSignals("<html><body><p>Hello</p></body></html>"),
      robotsFound: true,
      robotsContent: "User-agent: *\nDisallow: /\n",
      llmsFound: false,
      sitemapFound: false,
      responseMs: 2500,
    });

    expect(failingReport.seoScore).toBeLessThan(60);
    expect(failingReport.geoScore).toBeLessThan(50);
    const aiCrawlerCheck = failingReport.checks.find((c) => c.id === "geo-ai-crawlers");
    expect(aiCrawlerCheck?.status).toBe("fail");
  });
});
