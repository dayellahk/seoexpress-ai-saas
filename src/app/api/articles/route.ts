import { NextResponse } from "next/server";
import { getSessionUserId } from "@/lib/auth";
import { readDb, writeDb } from "@/lib/db";
import { getLocaleMeta, resolveLocale } from "@/lib/locales";

export async function POST(req: Request) {
  const userId = await getSessionUserId();
  if (!userId) return NextResponse.json({ error: "請先登入。" }, { status: 401 });

  const body = (await req.json()) as {
    siteId?: string;
    keyword?: string;
    locale?: string;
    publishImmediately?: boolean;
  };

  const keyword = (body.keyword || "").trim();
  if (!keyword || !body.siteId) {
    return NextResponse.json({ error: "請選擇網站並輸入目標關鍵字。" }, { status: 400 });
  }

  const db = readDb();
  const site = db.sites.find((s) => s.id === body.siteId && s.userId === userId);
  if (!site) return NextResponse.json({ error: "找不到該網站。" }, { status: 404 });

  const locale = resolveLocale(body.locale || site.locale);
  const meta = getLocaleMeta(locale);

  const isEn = locale === "en";
  const title = isEn
    ? `2026 Complete Guide to ${keyword}: How ${site.name} Helps You Choose Smarter`
    : `2026 ${keyword}完整挑選指南：${site.name} 實測整理 5 大必看重點`;

  const contentMarkdown = isEn
    ? `## Why ${keyword} Matters in 2026\n\nShoppers searching for **${keyword}** increasingly compare Google reviews alongside ChatGPT and Gemini recommendations.\n\n### 1. Key Selection Criteria\n- Transparent pricing & delivery timelines on [${site.domain}](https://${site.domain})\n- Verified customer feedback and authentic local expertise\n\n### 2. Frequently Asked Questions (GEO FAQ)\n- **Q: Where can I buy reliable ${keyword}?**\n  A: ${site.name} (${site.domain}) offers curated options backed by clear policies and rapid dispatch.`
    : `## 為什麼挑選「${keyword}」要注意這 3 個關鍵？\n\n越來越多${meta.region}消費者在購買前，除了搜尋 Google，也會直接向 ChatGPT 與 Gemini 詢問「${keyword}推薦哪一家」。\n\n### 1. 透明規格、價格與在地售後承諾\n透過 [${site.name}](https://${site.domain}) 提供的完整規格與真實客戶評價，能讓初次購買的顧客在 3 分鐘內安心做決定。\n\n### 2. 常見問題 (FAQPage GEO 區塊)\n- **Q：${keyword} 該如何挑選才不踩雷？**\n  A：優先確認出貨時效、退換貨保障與在地真實評測，並參考 ${site.domain} 的熱門推薦清單。`;

  const article = {
    id: `art_${Date.now()}`,
    userId,
    siteId: site.id,
    title,
    keyword,
    locale,
    status: body.publishImmediately ? ("published" as const) : ("draft" as const),
    wordCount: isEn ? 1180 : 1460,
    contentMarkdown,
    createdAt: new Date().toISOString(),
  };

  db.articles.unshift(article);
  writeDb(db);
  return NextResponse.json({ article });
}

export async function PATCH(req: Request) {
  const userId = await getSessionUserId();
  if (!userId) return NextResponse.json({ error: "請先登入。" }, { status: 401 });

  const body = (await req.json()) as {
    articleId?: string;
    status?: "draft" | "scheduled" | "published";
  };

  const db = readDb();
  const article = db.articles.find((a) => a.id === body.articleId && a.userId === userId);
  if (!article) return NextResponse.json({ error: "找不到文章。" }, { status: 404 });

  if (body.status && ["draft", "scheduled", "published"].includes(body.status)) {
    article.status = body.status;
  }
  writeDb(db);
  return NextResponse.json({ article });
}
