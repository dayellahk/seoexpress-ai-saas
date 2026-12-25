import { NextResponse } from "next/server";
import { evaluateAllCrawlers, normalizeDomainUrl } from "@/lib/robots-parser";

async function safeFetch(url: string, timeoutMs = 4500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      redirect: "follow",
      headers: {
        "User-Agent": "SEOExpressCloneRobotsChecker/1.0",
      },
    });
    const text = await res.text();
    return { ok: res.ok, status: res.status, text: text.slice(0, 100_000) };
  } catch {
    return { ok: false, status: 0, text: "" };
  } finally {
    clearTimeout(timer);
  }
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { domain?: string };
    if (!body.domain) {
      return NextResponse.json({ error: "請輸入要檢查的網域。" }, { status: 400 });
    }

    const { origin, hostname } = normalizeDomainUrl(body.domain);
    const [robotsRes, llmsRes, sitemapRes] = await Promise.all([
      safeFetch(`${origin}/robots.txt`),
      safeFetch(`${origin}/llms.txt`),
      safeFetch(`${origin}/sitemap.xml`),
    ]);

    const robotsContent = robotsRes.ok ? robotsRes.text : "";
    const evaluation = evaluateAllCrawlers(robotsContent);
    const sitemapUrls = [...evaluation.sitemaps];
    if (sitemapRes.ok && !sitemapUrls.includes(`${origin}/sitemap.xml`)) {
      sitemapUrls.push(`${origin}/sitemap.xml`);
    }

    return NextResponse.json({
      origin,
      hostname,
      robotsFound: robotsRes.ok && robotsContent.length > 0,
      robotsStatus: robotsRes.status,
      robotsContent: robotsContent.slice(0, 4000),
      llmsFound: llmsRes.ok && llmsRes.text.trim().length > 10,
      llmsStatus: llmsRes.status,
      sitemapFound: sitemapRes.ok || evaluation.sitemaps.length > 0,
      sitemapUrls,
      results: evaluation.results,
      summary: evaluation.summary,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "網址格式不正確" },
      { status: 400 }
    );
  }
}
