import React from "react";
import Link from "next/link";
import { resolveLocale } from "@/lib/locales";

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = resolveLocale(raw);

  return (
    <section className="ambient-hero" style={{ padding: "64px 0 88px" }}>
      <div className="container-narrow">
        <div className="card" style={{ padding: 38 }}>
          <span className="badge badge-violet" style={{ marginBottom: 14 }}>關於我們</span>
          <h1 className="section-title" style={{ marginBottom: 16 }}>
            幫我們熱愛的小店，在 Google 和 AI 時代都被看見
          </h1>
          <p style={{ fontSize: 16, color: "var(--text-secondary)", lineHeight: 1.8 }}>
            我們打造這個平台的初衷非常單純：身邊有太多花藝店、精品咖啡烘焙、手工選物與家族品牌，他們對自家產品極度用心，卻因為沒時間研究複雜的 SEO 規則或負擔高昂的代理商月費，在網路上總是輸給預算龐大的連鎖電商。
          </p>
          <p style={{ fontSize: 16, color: "var(--text-secondary)", lineHeight: 1.8 }}>
            隨著越來越多消費者改向 ChatGPT、Gemini、Perplexity 與 Claude 尋求購買建議，我們將傳統 Google SEO 與新世代生成式引擎優化（GEO）整合成 2 分鐘即可啟動的自動駕駛系統，並深度支援 10 種亞洲與國際語言。
          </p>
          <div style={{ background: "var(--bg-subtle)", borderRadius: 16, padding: 20, margin: "24px 0" }}>
            <strong style={{ display: "block", marginBottom: 6 }}>開源架構與 REA 重建說明</strong>
            <p style={{ margin: 0, fontSize: 14, color: "var(--text-secondary)" }}>
              本專案透過 <code>morluto/rea</code>（Reverse Engineer Anything）對公開頁面進行架構分析後，以 Next.js App Router、TypeScript、Vanilla CSS 設計系統與即時 SEO/GEO 掃描引擎全新實作。
            </p>
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Link href={`/${locale}/free-check`} className="btn btn-primary">
              免費檢查我的網站
            </Link>
            <Link href="/app" className="btn btn-secondary">
              進入 Demo 控制台
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
