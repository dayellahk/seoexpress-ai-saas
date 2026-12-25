import { NextResponse } from "next/server";
import { normalizeDomainUrl } from "@/lib/robots-parser";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { keyword?: string; targetUrl?: string };
    const keyword = (body.keyword || "").trim();
    const targetUrlRaw = (body.targetUrl || "").trim();

    if (!keyword || !targetUrlRaw) {
      return NextResponse.json({ error: "請填寫目標關鍵字與目標頁面網址。" }, { status: 400 });
    }

    const { origin, hostname } = normalizeDomainUrl(targetUrlRaw);
    const parsedTarget = new URL(/^https?:\/\//i.test(targetUrlRaw) ? targetUrlRaw : `https://${targetUrlRaw}`);
    const targetHref = parsedTarget.toString();

    // Try discovering real URLs from sitemap.xml, with smart fallback candidates
    let discoveredUrls: string[] = [];
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 3500);
      const res = await fetch(`${origin}/sitemap.xml`, { signal: controller.signal });
      clearTimeout(timer);
      if (res.ok) {
        const xml = await res.text();
        const matches = [...xml.matchAll(/<loc>([^<]+)<\/loc>/gi)].map((m) => m[1].trim());
        discoveredUrls = matches.filter((u) => u !== targetHref).slice(0, 6);
      }
    } catch {
      // fallback below
    }

    if (discoveredUrls.length === 0) {
      discoveredUrls = [
        `${origin}/`,
        `${origin}/blog/buying-guide`,
        `${origin}/faq`,
        `${origin}/about`,
        `${origin}/collections/best-sellers`,
      ].filter((u) => u !== targetHref);
    }

    const candidates = discoveredUrls.slice(0, 5).map((sourceUrl, idx) => {
      const pathPart = new URL(sourceUrl).pathname || "/";
      const anchorVariants = [
        keyword,
        `${keyword}推薦清單`,
        `查看完整${keyword}介紹`,
        `${hostname} ${keyword}`,
        `了解更多${keyword}`,
      ];
      const suggestedAnchor = anchorVariants[idx % anchorVariants.length];
      return {
        sourceUrl,
        pageTitle:
          pathPart === "/"
            ? `${hostname} 官方首頁`
            : `${hostname} — ${pathPart.replace(/^\/|\/$/g, "").replace(/[-_/]+/g, " ")}`,
        suggestedAnchor,
        relevanceScore: Math.max(72, 96 - idx * 5),
        htmlSnippet: `<a href="${targetHref}">${suggestedAnchor}</a>`,
        reason:
          idx === 0
            ? "首頁與高權重導覽頁連向目標頁，能最快傳遞站內權重與 AI 主題關聯。"
            : "在相關指南或常見問題內文自然置入錨點文字，可有效拉抬目標頁長尾排名。",
      };
    });

    return NextResponse.json({ keyword, targetUrl: targetHref, candidates });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "無法解析目標網址" },
      { status: 400 }
    );
  }
}
